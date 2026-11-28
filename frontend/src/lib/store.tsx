import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { api } from './api';
import type { Benchmark, Policy, Run, Scenario, Session } from './types';
interface Store {
 scenarios: Scenario[]; policies: Policy[]; sessions: Session[]; activeSession: Session|null; runs: Run[]; selectedRun: Run|null; benchmark: Benchmark|null;
 loading: boolean; error: string; notice: string; setNotice:(s:string)=>void; retry:()=>Promise<void>;
 activate:(id:string)=>void; ensureSession:(id:string)=>Promise<Session>; saveRun:(run:Run)=>void; selectRun:(id:string)=>void; setBenchmark:(b:Benchmark)=>void; refreshRuns:()=>Promise<void>;
}
const Context=createContext<Store|null>(null);
export function StoreProvider({children}:{children:ReactNode}){
 const [scenarios,setScenarios]=useState<Scenario[]>([]),[policies,setPolicies]=useState<Policy[]>([]),[sessions,setSessions]=useState<Session[]>([]),[sessionId,setSessionId]=useState(''),[runs,setRuns]=useState<Run[]>([]),[selectedId,setSelectedId]=useState(''),[benchmark,setBenchmark]=useState<Benchmark|null>(null),[loading,setLoading]=useState(true),[error,setError]=useState(''),[notice,setNotice]=useState('');
 const retry=useCallback(async()=>{setLoading(true);setError('');try{const [s,p,b]=await Promise.all([api.scenarios(),api.policies(),api.latest()]);setScenarios(s.scenarios);setPolicies(p.policies);setBenchmark(b);}catch(e){setError(e instanceof Error?e.message:'Unable to reach the local gateway.');}finally{setLoading(false);}},[]);
 useEffect(()=>{void retry();},[retry]);
 const activeSession=sessions.find(s=>s.id===sessionId)??null;
 const selectedRun=runs.find(r=>r.id===selectedId)??null;
 const saveRun=useCallback((r:Run)=>{setRuns(prev=>[r,...prev.filter(x=>x.id!==r.id)]);setSelectedId(r.id);},[]);
 const ensureSession=useCallback(async(scenarioId:string)=>{
  const existing=sessions.find(s=>s.scenario_id===scenarioId);if(existing){setSessionId(existing.id);return existing;}
  const response=await api.session(scenarioId);const session={...response,scenario_id:scenarioId};setSessions(prev=>[...prev,session]);setSessionId(session.id);return session;
 },[sessions]);
 const activate=useCallback((id:string)=>{setSessionId(id);setSelectedId(runs.find(r=>r.session_id===id)?.id??'');},[runs]);
 const refreshRuns=useCallback(async()=>{if(!activeSession)return;const response=await api.runs(activeSession);setRuns(prev=>[...response.runs,...prev.filter(r=>r.session_id!==activeSession.id)]);},[activeSession]);
 useEffect(()=>{
  if(!selectedRun||!activeSession||selectedRun.status!=='WAITING_APPROVAL')return;
  let closed=false;const tick=setInterval(()=>{api.run(activeSession,selectedRun.id).then(r=>{if(!closed)setRuns(prev=>prev.map(x=>x.id===r.id?r:x));}).catch(()=>{if(!closed)setNotice('Could not refresh the pending approval. Open Council to retry.');});},1500);
  return()=>{closed=true;clearInterval(tick);};
 },[selectedRun?.id,selectedRun?.status,activeSession]);
 const value=useMemo(()=>({scenarios,policies,sessions,activeSession,runs,selectedRun,benchmark,loading,error,notice,setNotice,retry,activate,ensureSession,saveRun,selectRun:setSelectedId,setBenchmark,refreshRuns}),[scenarios,policies,sessions,activeSession,runs,selectedRun,benchmark,loading,error,notice,retry,activate,ensureSession,saveRun,refreshRuns]);
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useStore(){const value=useContext(Context);if(!value)throw new Error('Missing gateway store.');return value;}
