import type {CitadelArtId} from './citadel-art';

// One ground plane for walls, courtyards and building feet. Units are village tiles.
export const baseSize={width:1000,height:680};
export function projectTile(u:number,v:number){return {x:500+(u-v)*15.5,y:94+(u+v)*8.3};}
export const baseBuildings:Record<CitadelArtId,{u:number;v:number;width:number;compartment:string}>={
 keep:{u:15,v:15,width:125,compartment:'core'},
 archive:{u:5.5,v:5.5,width:120,compartment:'archive'},
 tower:{u:7,v:15,width:90,compartment:'watchtower'},
 vault:{u:15,v:7,width:106,compartment:'vault'},
 barracks:{u:7,v:23,width:112,compartment:'barracks'},
 training:{u:15,v:23,width:112,compartment:'training'},
 council:{u:23,v:7,width:80,compartment:'council'},
 gate:{u:23,v:23,width:100,compartment:'approach'},
};
export const baseCompartments=[
 {id:'archive',u:3,v:3,w:8,h:8},
 {id:'watchtower',u:3,v:11,w:8,h:8},
 {id:'barracks',u:3,v:19,w:8,h:8},
 {id:'vault',u:11,v:3,w:8,h:8},
 {id:'core',u:11,v:11,w:8,h:8},
 {id:'training',u:11,v:19,w:8,h:8},
 {id:'council',u:19,v:3,w:8,h:8},
 {id:'approach',u:19,v:11,w:8,h:16},
];
export function groundPolygon(u:number,v:number,w:number,h:number){
 return [[u,v],[u+w,v],[u+w,v+h],[u,v+h]].map(([a,b])=>{const p=projectTile(a,b);return `${p.x},${p.y}`;}).join(' ');
}
const wallTiles=new Map<string,{u:number;v:number}>();
function wallLine(u1:number,v1:number,u2:number,v2:number){
 const steps=Math.max(Math.abs(u2-u1),Math.abs(v2-v1));
 for(let i=0;i<=steps;i++){const u=u1+(u2-u1)*i/steps,v=v1+(v2-v1)*i/steps;wallTiles.set(`${u},${v}`,{u,v});}
}
wallLine(3,3,27,3);wallLine(3,3,3,27);wallLine(3,27,27,27);wallLine(27,3,27,27);
wallLine(11,3,11,27);wallLine(19,3,19,27);wallLine(3,11,27,11);wallLine(3,19,19,19);
// A single three-tile entrance opens into the Gatehouse approach, away from the core.
for(const v of [22,23,24])wallTiles.delete(`27,${v}`);
export const baseWalls=[...wallTiles.values()].sort((a,b)=>(a.u+a.v)-(b.u+b.v)||a.u-b.u);
export const entryTorches=[{u:27,v:21},{u:27,v:25}];
