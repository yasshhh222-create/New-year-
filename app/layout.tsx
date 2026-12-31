import "./globals.css";
import Link from "next/link";
export const metadata={title:"Bloom For You"};
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>
  <nav className="flex justify-between p-4"><Link href="/" className="text-2xl" style={{fontFamily:"Caveat"}}>Bloom For You</Link><Link href="/create">Create</Link></nav>
  {Array.from({length:12},(_,i)=><i key={i} className="petal" style={{left:`${i*8.5}%`,animationDelay:`-${(i*5)%9}s`}}/>)}
  <main className="mx-auto max-w-5xl p-4">{children}</main>
  <footer className="p-6 text-center text-sm">Made with love and petals</footer></body></html>;
}
