import {BuildingArt} from './BuildingArt';
import type {CitadelArtId} from '../lib/citadel-art';
import {baseBuildings,baseCompartments,baseSize,baseWalls,entryTorches,groundPolygon,projectTile} from '../lib/base-layout';

type Control={id:string;name:string;sub:string};
type SceneItem={key:string;u:number;v:number;kind:'wall'|'torch'|'building';control?:Control};
export function VillageBase({buildings,selected,onSelect,hasDecision}:{buildings:readonly Control[];selected:string;onSelect:(id:string)=>void;hasDecision:boolean}){
 const scene:SceneItem[]=[
  ...baseWalls.map(w=>({...w,key:`wall-${w.u}-${w.v}`,kind:'wall' as const})),
  ...entryTorches.map(w=>({...w,key:`torch-${w.u}-${w.v}`,kind:'torch' as const})),
  ...buildings.map(control=>({...baseBuildings[control.id as CitadelArtId],key:control.id,kind:'building' as const,control})),
 ].sort((a,b)=>(a.u+a.v)-(b.u+b.v)||a.u-b.u);
 const entryStart=projectTile(31,23),entryEnd=projectTile(21,23);
 return <div className="citadel-map official-village fortified-base" data-compartments={baseCompartments.length}>
  <img className="village-terrain" src="/art/supercell/map/magic-scenery.png" width="1400" height="1085" alt="" aria-hidden="true"/>
  <svg className="base-ground" viewBox={`0 0 ${baseSize.width} ${baseSize.height}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
   <polygon className="base-clearing" points={groundPolygon(2.5,2.5,25,25)}/>
   {baseCompartments.map(c=><polygon key={c.id} data-compartment={c.id} className={`base-courtyard ${c.id==='core'?'core-courtyard':''}`} points={groundPolygon(c.u+.3,c.v+.3,c.w-.6,c.h-.6)}/>)}
   <path className="base-entry-shadow" d={`M${entryStart.x} ${entryStart.y}L${entryEnd.x} ${entryEnd.y}`}/>
   <path className="base-entry-path" d={`M${entryStart.x} ${entryStart.y}L${entryEnd.x} ${entryEnd.y}`}/>
   {buildings.map(b=>{const p=baseBuildings[b.id as CitadelArtId];return <polygon key={b.id} className={`building-foundation ${b.id==='keep'?'keep-foundation':''}`} points={groundPolygon(p.u-1.8,p.v-1.8,3.6,3.6)}/>;})}
   {selected in baseBuildings&&(()=>{const p=baseBuildings[selected as CitadelArtId];return <polygon className="base-selected-tile" points={groundPolygon(p.u-2,p.v-2,4,4)}/>;})()}
  </svg>
  {scene.map(item=>{
   const point=projectTile(item.u,item.v);
   const style={left:`${point.x/baseSize.width*100}%`,top:`${point.y/baseSize.height*100}%`,zIndex:Math.round(point.y)};
   if(item.kind!=='building')return <span key={item.key} className={`base-wall ${item.kind==='torch'?'base-wall-torch':''}`} data-wall-tile={`${item.u},${item.v}`} aria-hidden="true" style={style}><span><img src={`/art/supercell/map/${item.kind==='torch'?'wall-torch':'wall-piece'}.png`} width={item.kind==='torch'?290:75} height={item.kind==='torch'?290:71} alt="" draggable={false}/></span></span>;
   const b=item.control!,p=baseBuildings[b.id as CitadelArtId];
   return <button key={b.id} data-building={b.id} data-ground-tile={`${item.u},${item.v}`} className={`building building-${b.id} ${selected===b.id?'selected':''} ${b.id==='gate'&&hasDecision?'has-decision':''}`} style={{...style,width:`${p.width/baseSize.width*100}%`}} onClick={()=>onSelect(b.id)} aria-pressed={selected===b.id} aria-label={`${b.name}: ${b.sub}`}><BuildingArt id={b.id}/><strong>{b.name}</strong><small>{b.sub}</small></button>;
  })}
  <div className="base-labels" aria-hidden="true">{buildings.map(b=>{const p=baseBuildings[b.id as CitadelArtId],point=projectTile(p.u,p.v);return <span key={b.id} data-building-label={b.id} className={`base-label ${selected===b.id?'selected':''}`} style={{left:`${point.x/baseSize.width*100}%`,top:`${point.y/baseSize.height*100}%`}}>{b.name}</span>;})}</div>
 </div>;
}
