import {createClient} from "@supabase/supabase-js";
export const db=()=>createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
export const FLOWERS:Record<string,{petals:number;w:number;colors:string[]}>={
 Rose:{petals:7,w:13,colors:["#D9829B","#C43D5C","#FFF1F4"]},Tulip:{petals:3,w:12,colors:["#E9A9BB","#F2905F","#B57EDC"]},
 Sunflower:{petals:16,w:6,colors:["#F4B81C","#F08A24"]},Daisy:{petals:13,w:5,colors:["#FFFFFF","#FBD3E0"]},
 Lily:{petals:6,w:9,colors:["#FFF0F5","#F39AB8"]},Lavender:{petals:9,w:6,colors:["#9B84C9","#7559A8"]},
 Carnation:{petals:18,w:10,colors:["#F29BB0","#E0526F"]},"Baby’s breath":{petals:5,w:5,colors:["#FFFFFF","#F8DDE5"]}};
export const WRAPS:Record<string,string>={"Baby pink":"#F8DDE5",White:"#FFFFFF",Beige:"#E8D8BF",Newspaper:"#D8D3C4",Transparent:"#ffffff55",Luxury:"#49343D"};
export type Item={id:number;type:string;color:string;x:number;y:number;r:number;s:number};
export type Gift={recipient:string;sender:string;title:string;message:string;items:Item[];wrap:string;ribbon:string;cardBg:string;ink:string;align:"left"|"center"|"right";font:string};
