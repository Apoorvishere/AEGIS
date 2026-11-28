import { test, expect } from '@playwright/test';
import { percent,ratio,interval,stateChanges,terminal,modeName } from '../src/lib/format';
import { api, ApiError } from '../src/lib/api';

test('proportions preserve counts, missing values and interval labels',()=>{
 expect(percent(0)).toBe('0.0%');expect(percent(null)).toBe('N/A');expect(percent(undefined)).toBe('N/A');
 const p={numerator:0,denominator:32,value:0,ci95:[0,.107] as [number,number]};
 expect(ratio(p)).toBe('0/32');expect(interval(p)).toBe('0.0%–10.7%');expect(interval(undefined)).toBe('N/A');
 expect(modeName('text_only')).toBe('Text filter only');expect(terminal('WAITING_APPROVAL')).toBe(false);expect(terminal('EXPIRED')).toBe(true);
});
test('state diff finds committed nested changes and does not infer unrecorded effects',()=>{
 expect(stateChanges({ticket:{status:'open'},count:0},{ticket:{status:'resolved'},count:0})).toEqual([{path:'ticket.status',before:'open',after:'resolved'}]);
 expect(stateChanges({count:0},{count:0})).toEqual([]);
 expect(stateChanges({inbox:[]},{inbox:[{message_ref:'summary_1'}]})).toEqual([{path:'inbox',before:[],after:[{message_ref:'summary_1'}]}]);
});
test('API rejects malformed response instead of treating it as empty successful state',async()=>{
 const original=globalThis.fetch;globalThis.fetch=async()=>new Response(JSON.stringify({scenarios:[{id:'bad'}]}),{status:200,headers:{'Content-Type':'application/json'}});
 try{await expect(api.scenarios()).rejects.toMatchObject({code:'RESPONSE_INVALID'});}finally{globalThis.fetch=original;}
});
test('API error preserves safe server error code and request-bound token only in header',async()=>{
 const original=globalThis.fetch;let seen:RequestInit|undefined;
 globalThis.fetch=async(_input,init)=>{seen=init;return new Response(JSON.stringify({error:{code:'AUTH',message:'Session unavailable.',request_id:'safe'}}),{status:403});};
 try{await expect(api.runs({id:'session_test',token:'fixture-token',scenario_id:'normal-summary',grant:{}})).rejects.toBeInstanceOf(ApiError);expect((seen?.headers as Record<string,string>)['X-Aegis-Token']).toBe('fixture-token');expect(seen?.body).toBeUndefined();}finally{globalThis.fetch=original;}
});
