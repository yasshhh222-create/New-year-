"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {Flower} from "@/components/Bouquet";
import {FLOWERS} from "@/lib/data";

// name, colour, x, y, size
const BLOOMS:[string,string,number,number,number][]=[
 ["Lily","#F39AB8",-22,-9,30],["Tulip","#E9A9BB",22,-8,30],["Daisy","#FFFFFF",-18,9,28],
 ["Carnation","#E0526F",19,10,30],["Rose","#C43D5C",0,0,44]];

function Bloom({type,color,size,style}:{type:string;color:string;size:number;style:React.CSSProperties}){
 return <svg viewBox="-40 -40 80 80" style={{position:"absolute",width:`${size}vmin`,height:`${size}vmin`,...style}}><Flower type={type} color={color}/></svg>;
}

export default function Home(){
 const ref=useRef<HTMLDivElement>(null);
 const [p,setP]=useState(0);
 useEffect(()=>{
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const onScroll=()=>{const el=ref.current;if(!el)return;const r=el.getBoundingClientRect();
   setP(Math.min(1,Math.max(0,-r.top/(r.height-window.innerHeight))))};
  window.addEventListener("scroll",onScroll,{passive:true});
  return()=>window.removeEventListener("scroll",onScroll);
 },[]);

 return <div className="space-y-12 text-center">
  <div ref={ref} style={{height:"240vh",width:"100vw",marginLeft:"calc(50% - 50vw)"}}>
   <section className="sticky top-0 overflow-hidden text-white" style={{height:"100svh",background:"radial-gradient(circle at 50% 55%,#6b2f47 0%,#25101c 45%,#0d050a 80%)"}}>
    <Bloom type="Rose" color="#8d3a55" size={45} style={{left:"-12%",top:"12%",filter:"blur(7px)",opacity:.6,transform:`translateY(${p*-60}px)`}}/>
    <Bloom type="Lily" color="#a85c7c" size={35} style={{right:"-8%",top:"30%",filter:"blur(5px)",opacity:.6,transform:`translateY(${p*-100}px)`}}/>
    <h1 className="absolute inset-x-0 px-4 text-5xl md:text-7xl" style={{top:"8%",color:"#ffe4ee",textShadow:"0 4px 30px #000"}}>Send Someone A Little Happiness.</h1>
    <div style={{position:"absolute",left:"50%",top:"56%",transform:`scale(${1+p*.25})`}}>
     {BLOOMS.map(([type,color,x,y,size])=>{const k=1+p*.9;return <div key={type} style={{position:"absolute",transform:`translate(${x*k}vmin,${y*k*1.8}vmin)`}}>
       <Bloom type={type} color={color} size={size} style={{left:`${-size/2}vmin`,top:`${-size/2}vmin`,filter:"drop-shadow(0 12px 18px #000a) brightness(.95)",transform:`rotate(${p*90}deg)`}}/>
       <span className="absolute text-sm" style={{top:`${size/2}vmin`,left:-50,width:100,opacity:Math.max(0,p*2-1)}}>{type}</span></div>})}
    </div>
    <Bloom type="Daisy" color="#f8dde5" size={50} style={{right:"-18%",bottom:"-6%",filter:"blur(10px)",opacity:.5,transform:`scale(${1+p})`}}/>
    <div className="absolute inset-x-0" style={{bottom:"7%"}}>
     <Link className="btn main mr-2 inline-block" href="/create">Create Your Bouquet</Link>
     <a className="btn inline-block mt-2 text-[#49343D]" href="#flowers">Explore Flowers</a>
    </div>
   </section>
  </div>
  <section><h2 className="text-2xl mb-3">How it works</h2><p>Pick flowers, wrap them, write a card, then share your gift link.</p></section>
  <section id="flowers" className="grid grid-cols-2 md:grid-cols-4 gap-4">{Object.entries(FLOWERS).map(([n,f])=>
   <div key={n} className="rounded-3xl bg-white p-3 shadow"><svg viewBox="-40 -40 80 80"><Flower type={n} color={f.colors[0]}/></svg>{n}</div>)}</section>
 </div>;
}
