"""Verify pinned setup from a clean committed source archive inside Aegis/runtime."""
import datetime
import io
import json
import os
from pathlib import Path
import shutil
import socket
import subprocess
import sys
import tempfile
import time
import zipfile
import httpx

ROOT=Path(__file__).resolve().parents[1]

def stop_owned(process):
    if process is None:return
    if process.poll() is None:
        if os.name=='nt':
            subprocess.run(['taskkill','/PID',str(process.pid),'/T','/F'],capture_output=True,check=False)
        else:process.terminate()
        process.wait(timeout=10)

def main():
    runtime=ROOT/'runtime';runtime.mkdir(exist_ok=True)
    (ROOT/'evidence/checks').mkdir(parents=True,exist_ok=True)
    receipt={'timestamp':datetime.datetime.now(datetime.timezone.utc).isoformat(),'steps':[],'scope':'Clean committed archive, fresh local Python/npm install, build, start and real HTTP scenarios; network only for dependencies.'}
    began=time.perf_counter();process=None
    try:
        commit=subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip();receipt['git_commit']=commit
        archive=subprocess.check_output(['git','archive','--format=zip',commit],cwd=ROOT)
        with tempfile.TemporaryDirectory(prefix='clean-start-',dir=runtime,ignore_cleanup_errors=True) as folder:
            fresh=Path(folder)
            if not fresh.resolve().is_relative_to(runtime.resolve()):raise ValueError('Clean workspace outside Aegis/runtime.')
            with zipfile.ZipFile(io.BytesIO(archive)) as z:
                for member in z.namelist():
                    if not (fresh/member).resolve().is_relative_to(fresh.resolve()):raise ValueError('Archive path outside isolated clean workspace.')
                z.extractall(fresh)
            def run(command,cwd=fresh):
                started=time.perf_counter();p=subprocess.run(command,cwd=cwd,capture_output=True,text=True,encoding='utf-8',errors='replace')
                label='step-'+str(len(receipt['steps'])+1)
                (ROOT/'evidence/checks'/('fresh-'+label+'.log')).write_text(p.stdout+'\n'+p.stderr,encoding='utf-8')
                receipt['steps'].append({'command':command,'exit_code':p.returncode,'elapsed_seconds':round(time.perf_counter()-started,3),'log':'evidence/checks/fresh-'+label+'.log'})
                print(json.dumps(receipt['steps'][-1]),flush=True)
                if p.returncode:raise RuntimeError('Clean setup failed at '+label)
            run([sys.executable,'scripts/dev.py','--setup-only'])
            python=fresh/'.venv'/('Scripts/python.exe' if os.name=='nt' else 'bin/python')
            env=os.environ.copy();env['PYTHONPATH']=str(fresh/'backend');env['AEGIS_DB_PATH']=str(fresh/'runtime/aegis.sqlite3')
            with socket.socket() as sock:sock.bind(('127.0.0.1',0));port=sock.getsockname()[1]
            url=f'http://127.0.0.1:{port}';receipt['test_url']=url
            log=(ROOT/'evidence/checks/fresh-server.log').open('w',encoding='utf-8')
            process=subprocess.Popen([str(python),'-m','uvicorn','aegis.app:app','--host','127.0.0.1','--port',str(port),'--no-access-log'],cwd=fresh,env=env,stdout=log,stderr=subprocess.STDOUT)
            for _ in range(100):
                try:
                    if httpx.get(url+'/api/v1/health',timeout=1).status_code==200:break
                except httpx.HTTPError:pass
                time.sleep(.1)
            else:raise RuntimeError('Clean service did not start.')
            assert httpx.get(url+'/arena',timeout=5).status_code==200
            run([str(python),'scripts/http_verify.py','--url',url])
            shutil.copyfile(fresh/'evidence/http-verification.json',ROOT/'evidence/clean-start-http.json')
            stop_owned(process);process=None;log.close()
            receipt['status']='PASSED'
    except Exception as exc:
        receipt['status']='FAILED';receipt['error']=type(exc).__name__+': '+str(exc)
    finally:
        stop_owned(process)
        receipt['elapsed_seconds']=round(time.perf_counter()-began,3)
        (ROOT/'evidence/clean-start.json').write_text(json.dumps(receipt,indent=2),encoding='utf-8')
    print(json.dumps({'status':receipt['status'],'elapsed_seconds':receipt['elapsed_seconds']},indent=2));raise SystemExit(0 if receipt['status']=='PASSED' else 1)

if __name__=='__main__':main()
