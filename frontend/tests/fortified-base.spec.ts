import {test,expect} from '@playwright/test';
import fs from 'node:fs/promises';
import {baseBuildings,baseCompartments,baseWalls,entryTorches,projectTile} from '../src/lib/base-layout';

const evidenceDir=process.env.AEGIS_EVIDENCE_DIR??'../evidence/browser';

test('base has eight occupied compounds, a continuous wall network, a closed core and one deliberate entrance',()=>{
 expect(baseCompartments).toHaveLength(8);
 const walls=new Set(baseWalls.map(p=>`${p.u},${p.v}`));
 expect(walls.size).toBe(baseWalls.length);
 for(const p of Object.values(baseBuildings)){
  const compartment=baseCompartments.find(c=>c.id===p.compartment)!;
  expect(p.u).toBeGreaterThan(compartment.u);expect(p.u).toBeLessThan(compartment.u+compartment.w);
  expect(p.v).toBeGreaterThan(compartment.v);expect(p.v).toBeLessThan(compartment.v+compartment.h);
 }
 for(let i=11;i<=19;i++)for(const key of [`11,${i}`,`19,${i}`,`${i},11`,`${i},19`])expect(walls.has(key),`core wall ${key}`).toBe(true);
 for(let i=3;i<=27;i++){
  expect(walls.has(`3,${i}`)).toBe(true);expect(walls.has(`${i},3`)).toBe(true);expect(walls.has(`${i},27`)).toBe(true);
  expect(walls.has(`27,${i}`)).toBe(![22,23,24].includes(i));
 }
 const visited=new Set<string>();const queue=[baseWalls[0]];
 while(queue.length){const p=queue.pop()!,key=`${p.u},${p.v}`;if(visited.has(key))continue;visited.add(key);for(const [du,dv] of [[1,0],[-1,0],[0,1],[0,-1]]){const u=p.u+du,v=p.v+dv;if(walls.has(`${u},${v}`)&&!visited.has(`${u},${v}`))queue.push({u,v});}}
 expect(visited.size).toBe(walls.size);
 expect(entryTorches).toEqual([{u:27,v:21},{u:27,v:25}]);
});

test('walls, foundations and building feet share one projection and labels remain above foreground walls',async({page})=>{
 await fs.mkdir(evidenceDir,{recursive:true});await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/citadel');const base=page.locator('.fortified-base');
 await expect(base).toHaveAttribute('data-compartments','8');
 await expect(base.locator('.base-wall')).toHaveCount(baseWalls.length+entryTorches.length);
 await expect.poll(()=>base.locator('.base-wall img').evaluateAll(images=>images.every(i=>(i as HTMLImageElement).complete&&(i as HTMLImageElement).naturalWidth>0))).toBe(true);
 const measurements=[];
 for(const width of [1920,1440,1100,768,701]){
  await page.setViewportSize({width,height:1100});await page.evaluate(()=>document.fonts.ready);
  const rect=(await base.boundingBox())!;
  const points=[];
  for(const [id,p] of Object.entries(baseBuildings)){
   const image=(await base.locator(`[data-building="${id}"]>.official-building-art`).boundingBox())!;
   const expected=projectTile(p.u,p.v);
   expect(Math.abs((image.x+image.width/2-rect.x)/rect.width*1000-expected.x)).toBeLessThan(.1);
   expect(Math.abs((image.y+image.height-rect.y)/rect.height*680-expected.y)).toBeLessThan(.1);
   const label=(await base.locator(`[data-building-label="${id}"]`).boundingBox())!;
   expect(label.x).toBeGreaterThanOrEqual(rect.x);expect(label.x+label.width).toBeLessThanOrEqual(rect.x+rect.width);
   points.push({id,image,label,ground:expected});
  }
  const labelsZ=await base.locator('.base-labels').evaluate(el=>Number(getComputedStyle(el).zIndex));
  const wallZ=await base.locator('.base-wall').evaluateAll(els=>Math.max(...els.map(el=>Number(getComputedStyle(el).zIndex))));
  expect(labelsZ).toBeGreaterThan(wallZ);
  for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){
   const a=points[i].label,b=points[j].label;
   expect(a.x+a.width<=b.x||b.x+b.width<=a.x||a.y+a.height<=b.y||b.y+b.height<=a.y,`${width}px label collision`).toBe(true);
  }
  await page.mouse.move(0,0);await base.screenshot({path:`${evidenceDir}/fortified-base-${width}.png`,animations:'disabled'});
  measurements.push({width,map:rect,points,labelsZ,wallZ});
 }
 await fs.writeFile(`${evidenceDir}/base-structure.json`,JSON.stringify({checkedAt:new Date().toISOString(),compartments:baseCompartments,wallPieces:baseWalls.length,entranceWalls:entryTorches.length,measurements},null,2));
});
