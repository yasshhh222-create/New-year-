"use client";
import {motion} from "framer-motion";
import {FLOWERS,WRAPS,Gift} from "@/lib/data";
export function Flower({type,color}:{type:string;color:string}){
 const f=FLOWERS[type];
 return <g stroke="#49343d33">{[1,.6].map(k=>Array.from({length:f.petals},(_,i)=>
  <ellipse key={k+"-"+i} cy={-17*k} rx={f.w*k} ry={18*k} fill={color} transform={`rotate(${i*360/f.petals+(k<1?20:0)})`}/>))}
  <circle r={type==="Sunflower"?13:6} fill={type==="Sunflower"?"#6b4320":"#f6c453"}/></g>;
}
export default function Bouquet({gift,selected,onDown,onMove}:{gift:Gift;selected?:number;onDown?:(id:number)=>void;onMove?:(x:number,y:number)=>void}){
 return <svg viewBox="0 0 300 340" className="w-full max-w-md mx-auto select-none" style={{touchAction:onDown?"none":"auto"}}
  onPointerMove={e=>{if(!e.buttons||!onMove)return;const b=e.currentTarget.getBoundingClientRect();onMove((e.clientX-b.left)*300/b.width,(e.clientY-b.top)*340/b.height)}}>
  {gift.items.map(i=><path key={"s"+i.id} d={`M150 280Q150 220 ${i.x} ${i.y}`} stroke="#7a9a6a" strokeWidth="4" fill="none"/>)}
  {gift.items.map((i,n)=><g key={i.id} transform={`translate(${i.x} ${i.y}) rotate(${i.r}) scale(${i.s})`} onPointerDown={()=>onDown?.(i.id)} style={{cursor:"grab"}}>
   <motion.g initial={{scale:0}} animate={{scale:1}} transition={{delay:n*.08}}>
    {selected===i.id&&<circle r="38" fill="none" stroke="#D9829B" strokeDasharray="4"/>}<Flower type={i.type} color={i.color}/></motion.g></g>)}
  <path d="M70 200L150 325L230 200L180 235L150 220L120 235Z" fill={WRAPS[gift.wrap]} stroke="#E9A9BB" pointerEvents="none"/>
  <motion.path initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:1.2}} d="M150 275C100 245 100 305 150 275C200 245 200 305 150 275l-20 45M150 275l20 45" stroke={gift.ribbon} strokeWidth="7" fill="none" pointerEvents="none"/>
 </svg>;
}
export function Card({gift}:{gift:Gift}){
 return <div className="rounded-3xl p-6 shadow-lg whitespace-pre-wrap break-words text-2xl" style={{background:gift.cardBg,color:gift.ink,textAlign:gift.align,fontFamily:gift.font}}>
  <h3 className="text-3xl">{gift.title}</h3><p>Dear {gift.recipient},</p><p>{gift.message}</p><p>With love, {gift.sender}</p></div>;
}
