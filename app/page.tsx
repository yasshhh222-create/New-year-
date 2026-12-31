import Link from "next/link";
import {Flower} from "@/components/Bouquet";
import {FLOWERS} from "@/lib/data";
export default function Home(){
 return <div className="space-y-12 text-center">
  <section><h1 className="text-4xl md:text-6xl">Send Someone A Little Happiness.</h1><p className="my-4">Create a bouquet filled with flowers, memories and feelings.</p>
   <Link className="btn main mr-2 inline-block" href="/create">Create Your Bouquet</Link><a className="btn inline-block mt-2" href="#flowers">Explore Flowers</a></section>
  <section><h2 className="text-2xl mb-3">How it works</h2><p>Pick flowers, wrap them, write a card, then share your gift link.</p></section>
  <section id="flowers" className="grid grid-cols-2 md:grid-cols-4 gap-4">{Object.entries(FLOWERS).map(([n,f])=>
   <div key={n} className="rounded-3xl bg-white p-3 shadow"><svg viewBox="-40 -40 80 80"><Flower type={n} color={f.colors[0]}/></svg>{n}</div>)}</section></div>;
}
