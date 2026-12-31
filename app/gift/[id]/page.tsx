"use client";
import {use,useEffect,useState} from "react";
import {motion} from "framer-motion";
import Bouquet,{Card} from "@/components/Bouquet";
import {db,Gift} from "@/lib/data";
export default function GiftPage({params}:{params:Promise<{id:string}>}){
 const {id}=use(params);
 const [g,setG]=useState<Gift|null>(),[open,setOpen]=useState(false);
 useEffect(()=>{(async()=>{try{
  const {data}=await db().rpc("get_gift",{gift_id:id});const d=data?.[0];
  setG(d?{recipient:d.recipient_name,sender:d.sender_name,message:d.message,items:d.flower_positions,wrap:d.wrapping_style,ribbon:d.ribbon_colour,font:d.card_font,...d.card_theme}:null)
 }catch{setG(null)}})()},[id]);
 if(g===undefined)return <p className="text-center">Gathering your flowers…</p>;
 if(!g)return <p className="text-center">We couldn’t open this gift. Check the link and try again.</p>;
 if(!open)return <div className="space-y-6 text-center py-10">
  <motion.div className="text-9xl" animate={{rotate:[-4,4,-4]}} transition={{repeat:Infinity,duration:2}}>💌</motion.div>
  <h1 className="text-2xl">Someone has sent you something special.</h1><button className="btn main" onClick={()=>setOpen(true)}>Open Your Gift</button></div>;
 return <motion.div initial={{opacity:0,scale:.6,rotateX:60}} animate={{opacity:1,scale:1,rotateX:0}} transition={{duration:1}} className="mx-auto max-w-md space-y-4">
  <Bouquet gift={g}/><motion.div initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{delay:1.2}}><Card gift={g}/></motion.div></motion.div>;
}
