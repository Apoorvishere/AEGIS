import { citadelArt } from '../lib/citadel-art';
import type { CitadelArtId } from '../lib/citadel-art';

export function BuildingArt({id,className=''}:{id:string;className?:string}){
 if(!(id in citadelArt))return null;
 const art=citadelArt[id as CitadelArtId], [left,top,right,bottom]=art.bounds;
 const width=right-left,height=bottom-top;
 return <span className={`official-building-art ${className}`} style={{aspectRatio:`${width}/${height}`}} aria-hidden="true">
  <img src={art.src} alt="" width={art.width} height={art.height} draggable={false} style={{width:`${art.width/width*100}%`,left:`${-left/width*100}%`,top:`${-top/height*100}%`}}/>
 </span>;
}
