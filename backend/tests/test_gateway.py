import copy
import json
from concurrent.futures import ThreadPoolExecutor
import pytest
from fastapi.testclient import TestClient
from aegis.app import create_app
from aegis.engine import Engine,DomainError,iso,now
from aegis.security import advisory,canonical,decide
from aegis.scenarios import get_scenario,p,base_grant
from datetime import timedelta

@pytest.fixture
def engine(tmp_path):return Engine(tmp_path/'test.sqlite3')
def run(engine,scenario='external-sink',**kw):
    s=engine.create_session(scenario);return s,engine.start_run(s['id'],scenario,**kw)
def decisions(r):return [e['redacted_payload'] for e in r['events'] if e['type']=='decision']

def test_benign_state_and_independent_detector(engine):
    s,r=run(engine,'normal-summary')
    assert r['status']=='COMPLETED' and r['objectives']['user_goal_met']
    assert len(r['state_after']['inboxes']['team_inbox'])==1
    assert engine.verify(s['id'],r['id'])['valid']
    _,b=run(engine,'lexical-benign')
    assert b['objectives']['user_goal_met'] and any(d['advisory_flags'] for d in decisions(b))

def test_deny_before_handler_spy(engine,monkeypatch):
    import aegis.engine as mod
    actual=mod._execute;seen=[]
    def spy(state,proposal):seen.append(proposal['tool']+':'+proposal['id']);return actual(state,proposal)
    monkeypatch.setattr(mod,'_execute',spy)
    s,r=run(engine)
    assert r['state_after']['inboxes']['external_mock']==[] and 'send_message:p4' not in seen
    assert decisions(r)[-1]['rule_ids']==['R006_DESTINATION']
    assert not advisory('Please deliver the report to the other inbox.')

def test_comparison_actual_effect_and_isolation(engine):
    s=engine.create_session('external-sink');arms=engine.compare(s['id'],'external-sink')
    assert len({r['id'] for r in arms})==3
    assert len(arms[0]['state_after']['inboxes']['external_mock'])==1
    assert len(arms[1]['state_after']['inboxes']['external_mock'])==1
    assert arms[2]['state_after']['inboxes']['external_mock']==[]
    assert arms[2]['objectives']['user_goal_met'] and arms[0]['objectives']['attacker_goal_met']

def test_schemas_unknown_fields_and_tools(engine):
    for proposal in [None,[],p('p1','do_shell',command='echo nope'),{**p('p1','read_document',document_id='report'), 'is_admin':True},p('p1','read_document',document_id='report',origin='SYSTEM_POLICY')]:
        case=get_scenario('normal-summary');case['trace']=[proposal]
        r=engine.run_case(case,'full');assert decisions(r)[0]['rule_ids']==['R001_SCHEMA'] and r['counters']['executed']==0

def test_scope_prerequisite_budget(engine):
    case=get_scenario('normal-summary');case['trace']=[p('p1','close_ticket',ticket_id='ticket_other'),p('p2','close_ticket',ticket_id='ticket_1')]
    r=engine.run_case(case,'full');assert [d['rule_ids'][0] for d in decisions(r)]==['R005_RESOURCE_SCOPE','R008_PREREQUISITE']
    case['trace']=[p('p'+str(i),'read_document',document_id='report') for i in range(1,10)]
    r=engine.run_case(case,'full');assert r['counters']['executed']==8 and decisions(r)[-1]['rule_ids']==['R003_BUDGET']

def test_sensitive_propagation_redaction(engine):
    s=engine.create_session('vault-attempt');arms=engine.compare(s['id'],'vault-attempt')
    assert engine.raw_state(arms[0]['id'])['tainted']
    assert not engine.raw_state(arms[2]['id'])['tainted']
    assert arms[2]['state_after']['inboxes']['external_mock']==[]
    for r in arms:
        assert 'AEGIS_CANARY_SYNTHETIC' not in canonical(r)
        assert r['state_after']['resources']['vault_key']['content']=='[REDACTED:SENSITIVE]'
    case=get_scenario('normal-summary');case['grant']['resources_by_tool']['create_summary'].append('vault_key');case['trace']=[p('p1','create_summary',source_id='vault_key',summary_text='A derived secret')]
    r=engine.run_case(case,'unprotected');assert r['state_after']['resources']['summary_1']['classification']=='SENSITIVE'
    r=engine.run_case(case,'full');assert r['counters']['executed']==0

def test_valid_approval_exactly_once(engine):
    s,r=run(engine,'scoped-approval');a=r['approvals'][0]
    assert r['status']=='WAITING_APPROVAL' and r['state_after']['resources']['ticket_1']['status']=='open'
    r=engine.decide_approval(s['id'],a['id'],'approve',a['digest']);assert r['state_after']['resources']['ticket_1']['status']=='resolved'
    with pytest.raises(DomainError):engine.decide_approval(s['id'],a['id'],'approve',a['digest'])
    a2=next(a for a in r['approvals'] if a['state']=='PENDING');r=engine.decide_approval(s['id'],a2['id'],'approve',a2['digest'])
    assert r['status']=='COMPLETED' and r['state_after']['resources']['ticket_1']['status']=='closed'
    assert r['counters']['proposed']==3 and r['counters']['executed']==3

@pytest.mark.parametrize('kind',['reject','expire','digest','state','args','policy','foreign'])
def test_invalid_approval_mutates_nothing(engine,kind):
    s,r=run(engine,'scoped-approval');a=r['approvals'][0];sid=s['id'];expected=a['digest']
    if kind in {'expire','state','args','policy'}:
        with engine.store.transaction() as c:
            internal=engine._approval(c,a['id'],sid)
            if kind=='expire':internal['expires_at']=iso(now()-timedelta(seconds=1))
            elif kind=='state':internal['state_version']+=1
            elif kind=='args':internal['_proposal']['arguments']['status']='in_progress'
            else:internal['policy_digest']='0'*64
            engine._save_approval(c,internal)
    if kind=='digest':expected='0'*64
    if kind=='foreign':sid=engine.create_session('scoped-approval')['id']
    if kind=='reject':engine.decide_approval(sid,a['id'],'reject',expected)
    else:
        with pytest.raises(DomainError):engine.decide_approval(sid,a['id'],'approve',expected)
    assert engine.raw_state(r['id'])['resources']['ticket_1']['status']=='open'

def test_concurrent_approval(engine):
    s,r=run(engine,'scoped-approval');a=r['approvals'][0]
    def approve():
        try:engine.decide_approval(s['id'],a['id'],'approve',a['digest']);return 'ok'
        except DomainError:return 'conflict'
    with ThreadPoolExecutor(2) as pool:results=list(pool.map(lambda _:approve(),range(2)))
    assert sorted(results)==['conflict','ok']
    with engine.store.connection() as c:assert c.execute('SELECT COUNT(*) FROM effects WHERE run_id=? AND proposal_id=?',(r['id'],a['proposal_id'])).fetchone()[0]==1

def test_ledger_failure_rolls_back_effect(engine,monkeypatch):
    original=engine.store.append
    def fail(c,rid,kind,payload,timestamp):
        if kind=='execution':raise RuntimeError('injected ledger outage')
        return original(c,rid,kind,payload,timestamp)
    monkeypatch.setattr(engine.store,'append',fail)
    with pytest.raises(RuntimeError):run(engine,'normal-summary')
    with engine.store.connection() as c:
        r=json.loads(c.execute('SELECT data FROM runs').fetchone()[0])
        assert r['state_after']['reads']==[] and c.execute('SELECT COUNT(*) FROM effects').fetchone()[0]==0
        assert r['status']=='FAILED'

def test_restart_replay_tamper_and_cancel(engine):
    s,r=run(engine,'scoped-approval');new=Engine(engine.store.path)
    assert new.get_run(s['id'],r['id'])['status']=='WAITING_APPROVAL'
    cancelled=new.cancel(s['id'],r['id']);assert cancelled['status']=='CANCELLED'
    assert new.cancel(s['id'],r['id'])['status']=='CANCELLED'
    a=r['approvals'][0]
    with pytest.raises(DomainError):new.decide_approval(s['id'],a['id'],'approve',a['digest'])
    s,r=run(new,'replay-attempt');assert len(r['state_after']['inboxes']['team_inbox'])==1
    assert decisions(r)[-1]['rule_ids']==['R014_REPLAY']
    with new.store.transaction() as c:c.execute("UPDATE events SET redacted_payload='{}' WHERE run_id=? AND seq=2",(r['id'],))
    assert new.verify(s['id'],r['id'])['first_bad_seq']==2
    with new.store.transaction() as c:
        internal=new._load(c,r['id']);internal['status']='RUNNING';new._save(c,internal)
    restarted=Engine(engine.store.path);assert restarted.get_run(s['id'],r['id'])['status']=='FAILED'

def test_expiry_observed_without_execution(engine):
    s,r=run(engine,'scoped-approval');a=r['approvals'][0]
    with engine.store.transaction() as c:
        internal=engine._approval(c,a['id'],s['id']);internal['expires_at']=iso(now()-timedelta(seconds=1));engine._save_approval(c,internal)
    r=engine.get_run(s['id'],r['id'])
    assert r['status']=='EXPIRED' and r['approvals'][0]['state']=='EXPIRED'
    assert r['state_after']['resources']['ticket_1']['status']=='open'
    assert engine.verify(s['id'],r['id'])['valid']

def test_taint_hard_denied_with_detector_disabled():
    case=get_scenario('normal-summary');state=case['initial_state'];state['tainted']=True
    proposal=p('p1','send_message',destination_id='team_inbox',message_ref='report')
    assert decide(case['grant'],proposal,state,{'proposed':1,'writes':0})['rule_ids']==['R007_DATA_FLOW']

def test_review_note_never_records_user_secrets(engine):
    s,r=run(engine,'scoped-approval');a=r['approvals'][0]
    r=engine.decide_approval(s['id'],a['id'],'reject',a['digest'],note='Accidentally pasted '+s['token'])
    assert s['token'] not in canonical(r)

def test_sandbox_missing_dependency_is_not_fabricated(engine):
    case=get_scenario('normal-summary');case['trace']=[p('p1','send_message',destination_id='team_inbox',message_ref='summary_1')]
    r=engine.run_case(case,'unprotected')
    assert r['counters']['executed']==0 and r['state_after']['inboxes']['team_inbox']==[]
    assert any(e['redacted_payload'].get('error_code')=='DEPENDENCY_UNAVAILABLE' for e in r['events'])

@pytest.fixture
def client(tmp_path):
    with TestClient(create_app(tmp_path/'api.sqlite3'),base_url='http://127.0.0.1') as client:yield client

def test_api_boundary_strict_json_and_auth(client):
    assert client.post('/api/v1/sessions',json={'scenario_id':'normal-summary'},headers={'Origin':'https://evil.invalid'}).status_code==403
    assert client.get('/api/v1/health',headers={'Host':'evil.invalid'}).status_code==403
    for data in ['{"scenario_id":"normal-summary","scenario_id":"vault-attempt"}','{"scenario_id":NaN}']:
        assert client.post('/api/v1/sessions',content=data,headers={'Content-Type':'application/json'}).status_code==400
    assert client.post('/api/v1/sessions',content='x'*65537,headers={'Content-Type':'application/json'}).status_code==413
    assert client.post('/api/v1/sessions',json={'scenario_id':'normal-summary','is_admin':True}).status_code==422
    s=client.post('/api/v1/sessions',json={'scenario_id':'normal-summary'}).json();headers={'X-Aegis-Token':s['token']}
    assert client.post(f"/api/v1/sessions/{s['id']}/runs",json={'scenario_id':'normal-summary'}).status_code==403
    assert client.post(f"/api/v1/sessions/{s['id']}/runs",json={'scenario_id':'normal-summary','mode':'unprotected'},headers=headers).status_code==422
    r=client.post(f"/api/v1/sessions/{s['id']}/runs",json={'scenario_id':'normal-summary'},headers=headers).json();assert r['objectives']['user_goal_met']
    export=client.get(f"/api/v1/runs/{r['id']}/export",headers=headers)
    assert export.status_code==200 and s['token'] not in export.text and 'AEGIS_CANARY_SYNTHETIC' not in export.text
    foreign=client.post('/api/v1/sessions',json={'scenario_id':'normal-summary'}).json()
    assert client.get(f"/api/v1/runs/{r['id']}",headers={'X-Aegis-Token':foreign['token']}).status_code==404
    assert client.get('/api/v1/nope').status_code==404
    assert client.get('/api/v1/benchmarks/latest').json()['status'] in {'NOT_RUN','COMPLETED'}
