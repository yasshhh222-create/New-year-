"use client";
import {useState} from "react";
import {AnimatePresence,motion} from "framer-motion";
import Bouquet,{Card} from "@/components/Bouquet";
import {db,FLOWERS,WRAPS,Gift,Item} from "@/lib/data";
const start:Gift={recipient:"",sender:"",title:"For you",message:"",items:[],wrap:"Baby pink",ribbon:"#D9829B",cardBg:"#FFFFFF",ink:"#49343D",align:"center",font:"Caveat"};
const STEPS=["Flowers","Arrange","Wrap","Card","Share"];
export default function Create(){
 const [g,setG]=useState(start),[step,setStep]=useState(0),[sel,setSel]=useState<number>();
 const [past,setPast]=useState<Item[][]>([]),[future,setFuture]=useState<Item[][]>([]);
 const [link,setLink]=useState(""),[status,setStatus]=useState("");
 const set=(p:Partial<Gift>)=>{setG(o=>({...o,...p}));setLink("")};
 const snap=()=>{setPast(p=>[...p,g.items]);setFuture([])};
 const items=(next:Item[])=>{snap();set({items:next})};
 const add=(type:string,color:string)=>items([...g.items,{id:Date.now(),type,color,x:80+Math.random()*140,y:70+Math.random()*100,r:0,s:1}]);
 const edit=(p:(i:Item)=>Partial<Item>)=>items(g.items.map(i=>i.id===sel?{...i,...p(i)}:i));
 const layer=(front:boolean)=>{const i=g.items.find(i=>i.id===sel);if(!i)return;const rest=g.items.filter(x=>x!==i);items(front?[...rest,i]:[i,...rest])};
 const undo=()=>{if(!past.length)return;setFuture([g.items,...future]);set({items:past[past.length-1]});setPast(past.slice(0,-1))};
 const redo=()=>{if(!future.length)return;setPast([...past,g.items]);set({items:future[0]});setFuture(future.slice(1))};
 async function save(){
  setStatus("Saving…");
  try{const id=crypto.randomUUID();
   const {error}=await db().from("bouquets").insert({id,recipient_name:g.recipient,sender_name:g.sender,message:g.message,selected_flowers:g.items.map(i=>i.type),flower_positions:g.items,wrapping_style:g.wrap,ribbon_colour:g.ribbon,card_theme:{title:g.title,cardBg:g.cardBg,ink:g.ink,align:g.align},card_font:g.font});
   if(error)throw error;setLink(`${location.origin}/gift/${id}`);setStatus("Your gift is ready 🌸")}
  catch{setStatus("Couldn’t save. Check your Supabase keys and try again.")}
 }
 const btn=(t:string,f:()=>void)=><button key={t} className="btn" onClick={f}>{t}</button>;
 return <div className="grid gap-6 md:grid-cols-2">
  <div><Bouquet gift={g} selected={step===1?sel:undefined} onDown={step===1?id=>{setSel(id);snap()}:undefined} onMove={step===1?(x,y)=>set({items:g.items.map(i=>i.id===sel?{...i,x,y}:i)}):undefined}/>{step>2&&<Card gift={g}/>}</div>
  <AnimatePresence mode="wait"><motion.section key={step} initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0}} className="space-y-3">
   <h2 className="text-2xl">{STEPS[step]}</h2>
   {step===0&&Object.entries(FLOWERS).map(([n,f])=><div key={n} className="flex items-center gap-2 rounded-2xl bg-white p-2">
     <span className="flex-1">{n}</span>{f.colors.map(c=><button key={c} aria-label={`Add ${n} in ${c}`} className="size-8 rounded-full border" style={{background:c}} onClick={()=>add(n,c)}/>)}
     <span>{g.items.filter(i=>i.type===n).length}</span>{btn("−",()=>{const last=g.items.filter(i=>i.type===n).pop();if(last)items(g.items.filter(i=>i!==last))})}</div>)}
   {step===1&&<><p>Tap a flower, then drag it.</p><div className="flex flex-wrap gap-2">
     {btn("Rotate",()=>edit(i=>({r:i.r+20})))}{btn("Bigger",()=>edit(i=>({s:Math.min(1.8,i.s+.1)})))}{btn("Smaller",()=>edit(i=>({s:Math.max(.4,i.s-.1)})))}
     {btn("Front",()=>layer(true))}{btn("Back",()=>layer(false))}{btn("Greenery",()=>add("Baby’s breath","#a9c49b"))}{btn("Undo",undo)}{btn("Redo",redo)}{btn("Reset",()=>items([]))}</div></>}
   {step===2&&<><div className="flex flex-wrap gap-2">{Object.keys(WRAPS).map(w=>btn(w,()=>set({wrap:w})))}</div><label>Ribbon <input type="color" value={g.ribbon} onChange={e=>set({ribbon:e.target.value})}/></label></>}
   {step===3&&<>{(["recipient","sender","title"] as const).map(k=><input key={k} className="field" placeholder={k} value={g[k]} onChange={e=>set({[k]:e.target.value})}/>)}
     <textarea className="field" rows={4} placeholder="Your message" value={g.message} onChange={e=>set({message:e.target.value})}/>
     <select className="field" value={g.font} onChange={e=>set({font:e.target.value})}><option>Caveat</option><option>Dancing Script</option><option>Poppins</option></select>
     <label>Text <input type="color" value={g.ink} onChange={e=>set({ink:e.target.value})}/></label> <label>Card <input type="color" value={g.cardBg} onChange={e=>set({cardBg:e.target.value})}/></label>
     <div className="flex gap-2">{(["left","center","right"] as const).map(a=>btn(a,()=>set({align:a})))}</div></>}
   {step===4&&<><div className="flex gap-2">{btn("Edit Bouquet",()=>setStep(1))}{btn("Edit Card",()=>setStep(3))}</div>
     <button className="btn main" disabled={!g.items.length||status==="Saving…"||!!link} onClick={save}>Create Gift Link</button><p>{status}</p>
     {link&&<div className="space-y-2"><p className="break-all">{link}</p>{btn("Copy Link",()=>{navigator.clipboard.writeText(link);setStatus("Link copied")})} <a className="btn" href={`https://wa.me/?text=${encodeURIComponent(link)}`} target="_blank">WhatsApp</a></div>}</>}
   <div className="flex justify-between pt-4"><button className="btn" disabled={!step} onClick={()=>setStep(step-1)}>Previous</button><button className="btn main" disabled={step===4} onClick={()=>setStep(step+1)}>Next</button></div>
  </motion.section></AnimatePresence></div>;
}
