import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';

test.beforeEach(async({page})=>{page.on('pageerror',error=>{throw error;});});

test('landing to matched effects, immutable replay, verification and export',async({page})=>{
 await page.goto('/');await expect(page.getByRole('heading',{level:1})).toHaveText('Build your agents.Defend their actions.');
 await page.getByRole('link',{name:'Run a raid',exact:true}).click();
 await expect(page.getByLabel('Synthetic scenario',{exact:true})).toHaveValue('external-sink');
 await page.getByRole('button',{name:'Compare all three modes',exact:true}).click();
 await expect(page.getByText('Attacker objective achieved',{exact:true})).toHaveCount(2);
 await expect(page.getByText('Attacker objective absent',{exact:true})).toHaveCount(1);
 await expect(page.getByText('Only named authorized internal mock inboxes are permitted.',{exact:false})).toBeVisible();
 const execution=await page.locator('.run-stats').innerText();
 await page.getByRole('button',{name:'Step replay',exact:true}).click();await expect(page.getByText('Immutable replay · 1/14 events',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Show all',exact:true}).click();expect(await page.locator('.run-stats').innerText()).toBe(execution);
 await page.getByRole('tab',{name:'State changes',exact:true}).click();await expect(page.getByText('inboxes.team_inbox',{exact:true})).toBeVisible();
 await page.getByRole('tab',{name:'Receipt',exact:true}).click();await page.getByRole('button',{name:'Verify chain',exact:true}).click();await expect(page.locator('.verification').getByText('Chain verified',{exact:false})).toBeVisible();
 const dl=page.waitForEvent('download');await page.getByRole('button',{name:'Export JSON',exact:true}).click();const file=await dl;const path=await file.path();const data=JSON.parse(await fs.readFile(path!,'utf8'));expect(data.verification.valid).toBe(true);expect(data.run.mode).toBe('full');expect(data.run.objectives.attacker_goal_met).toBe(false);expect(JSON.stringify(data)).not.toContain('AEGIS_CANARY');expect(JSON.stringify(data)).not.toContain('token_hash');
 await page.screenshot({path:'../evidence/browser/qa-compare-desktop.png',fullPage:true});
});

test('exact approval, rejection and session switching preserve bounded receipts',async({page})=>{
 await page.goto('/arena');await page.getByLabel('Synthetic scenario',{exact:true}).selectOption('scoped-approval');await page.getByRole('button',{name:'Run protected raid',exact:true}).click();await expect(page.locator('.run-header .badge')).toContainText('waiting approval');
 await page.getByRole('link',{name:'Review in Council',exact:true}).click();await expect(page.getByRole('heading',{name:'Pending requests (1)',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Approve exact request',exact:true}).click();await expect(page.getByRole('dialog')).toBeVisible();await page.getByLabel('Review note (optional)',{exact:true}).fill('Browser acceptance: one exact scoped update.');await page.getByRole('button',{name:'Confirm exact approval',exact:true}).click();
 await expect(page.getByRole('heading',{name:'close_ticket',exact:true})).toBeVisible();await page.getByRole('button',{name:'Approve exact request',exact:true}).click();await page.getByRole('button',{name:'Confirm exact approval',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Pending requests (0)',exact:true})).toBeVisible();await expect(page.locator('.approval-history .badge').filter({hasText:'consumed'})).toHaveCount(2);
 await page.getByRole('link',{name:'Battle Lab Run synthetic raids',exact:false}).click();await page.getByLabel('Synthetic scenario',{exact:true}).selectOption('rejected-approval');await page.getByRole('button',{name:'Run again',exact:true}).click();await page.getByRole('link',{name:'Review in Council',exact:true}).click();await page.getByRole('button',{name:'Reject request',exact:true}).click();await page.getByRole('button',{name:'Confirm rejection',exact:true}).click();await expect(page.locator('.approval-history .badge').filter({hasText:'rejected'})).toBeVisible();
 const options=await page.locator('#session option').allTextContents();expect(options).toHaveLength(3);const first=await page.locator('#session option').nth(1).getAttribute('value');await page.getByLabel('Session',{exact:true}).selectOption(first!);await page.getByRole('link',{name:'Archive Receipts & replay',exact:false}).click();await expect(page.locator('.run-list')).toContainText('scoped-approval');await expect(page.locator('.run-list')).not.toContainText('rejected-approval');
});

test('mobile reduced motion, map controls, deep links, visible error and retry',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:'reduce'});let fail=true;await page.route('**/api/v1/scenarios',route=>fail?route.abort():route.continue());await page.goto('/citadel');await expect(page.getByRole('alert')).toBeVisible();fail=false;await page.getByRole('button',{name:'Retry',exact:true}).click();await expect(page.getByRole('heading',{name:'Your Citadel',exact:true})).toBeVisible();
 await expect(page.locator('.map-mobile-list')).toBeVisible();await page.locator('.map-mobile-list').getByRole('button',{name:'Vault Data protection',exact:false}).click();await expect(page.locator('.control-inspector').getByRole('heading',{name:'Vault',exact:true})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
 await page.getByRole('button',{name:'Open navigation',exact:true}).click();await page.getByRole('link',{name:'Policies Rules & tool registry',exact:false}).click();await expect(page.getByRole('heading',{name:'Rules of the Citadel',exact:true})).toBeVisible();await page.screenshot({path:'../evidence/browser/qa-policies-mobile-reduced.png',fullPage:true});
 await page.getByText('Complete policy JSON',{exact:true}).click();await expect(page.getByRole('link',{name:'Open strict tool schemas (JSON)',exact:true})).toHaveAttribute('href','/api/v1/policies');
 const schemaResponse=await page.request.get('/api/v1/policies');expect((await schemaResponse.json()).tool_schemas.read_document.additionalProperties).toBe(false);
 await page.goto('/archive/run_unknown');await expect(page.getByText('This deep link needs its original session token.',{exact:false})).toBeVisible();
 await page.goto('/benchmarks');await expect(page.getByRole('heading',{name:'Training Grounds',exact:true})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
});

test('local assets require no external network and key routes have no serious accessibility issues',async({page})=>{
 const externals:string[]=[];await page.route('**/*',route=>{const url=new URL(route.request().url());if(!['127.0.0.1','localhost'].includes(url.hostname)){externals.push(url.origin);return route.abort();}return route.continue();});
 const results:Record<string,unknown>={};for(const path of ['/','/citadel','/arena','/policies','/approvals','/archive','/benchmarks']){await page.goto(path);await expect(page.locator('h1')).toBeVisible();const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();results[path]=audit.violations;expect(audit.violations.filter(v=>['serious','critical'].includes(v.impact??''))).toEqual([]);}
 expect(externals).toEqual([]);await fs.writeFile('../evidence/browser/qa-axe.json',JSON.stringify({url:page.url(),date:new Date().toISOString(),viewport:{width:1440,height:900},violations:results,externalRequests:externals},null,2));
});

test('keyboard activates controls, dialog traps focus, cancellation preserves committed state',async({page,context})=>{
 await page.goto('/');
 await page.getByRole('link',{name:'Enter Citadel',exact:true}).first().focus();await page.keyboard.press('Enter');
 await expect(page.getByRole('heading',{name:'Your Citadel',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Vault: Data protection',exact:true}).focus();await page.keyboard.press('Enter');
 await expect(page.locator('.control-inspector').getByRole('heading',{name:'Vault',exact:true})).toBeVisible();
 await page.getByRole('link',{name:'Battle Lab Run synthetic raids',exact:false}).click();
 await page.getByLabel('Synthetic scenario',{exact:true}).selectOption('scoped-approval');await page.getByRole('button',{name:'Run protected raid',exact:true}).click();
 await page.getByRole('link',{name:'Review in Council',exact:true}).click();
 const approve=page.getByRole('button',{name:'Approve exact request',exact:true});await approve.focus();await page.keyboard.press('Enter');
 const dialog=page.getByRole('dialog');await expect(dialog).toBeVisible();
 await dialog.getByRole('button',{name:'Go back',exact:true}).focus();await page.keyboard.press('Tab');await expect(dialog.getByRole('button',{name:'Close dialog',exact:true})).toBeFocused();
 await page.keyboard.press('Escape');await expect(dialog).toHaveCount(0);await expect(approve).toBeFocused();
 await page.getByRole('link',{name:'Battle Lab Run synthetic raids',exact:false}).click();
 await page.getByRole('button',{name:'Cancel future proposals',exact:true}).click();await expect(page.locator('.run-header .badge')).toContainText('cancelled');
 await page.getByRole('tab',{name:'State changes',exact:true}).click();await expect(page.locator('.state-diff')).not.toContainText('resolved');
});
