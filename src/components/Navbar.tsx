'use client';
import Link from 'next/link';
import { useState } from 'react';
type User={name?:string;email?:string}|null;
type Props={user?:User;onOpenJosette?:()=>void;};
export default function Navbar({user,onOpenJosette}:Props){
  const [menuOpen,setMenuOpen]=useState(false);
  const userName=user?.name||user?.email||'Mon compte';
  const Links=()=> (<>
    <Link href="/qui-est-josette" className="text-vertsauge hover:underline">Qui est Josette</Link>
    <Link href="/comment-ca-marche" className="text-vertsauge hover:underline">Comment ça marche ?</Link>
    <Link href="/galerie" className="text-vertsauge hover:underline">Galerie</Link>
    <Link href="/tarifs" className="text-vertsauge hover:underline">Tarifs</Link>
    <Link href="/faq" className="text-vertsauge hover:underline">FAQ</Link>
    <Link href="/contact" className="text-vertsauge hover:underline">Contact</Link>
    <Link href="/mes-livres" className="text-vertsauge hover:underline">Mes livres</Link>
  </>);
  return(<nav className="bg-creme shadow sticky top-0 z-50">
    <div className="container mx-auto px-4 py-3 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold text-terracotta">Hello Josette</Link>
      <div className="hidden md:flex gap-6 items-center">
        <Links />
        <button onClick={onOpenJosette} className="bg-terracotta text-white px-3 py-2 rounded">Créer mon livre</button>
        {user?(<span className="bg-vertsauge text-white px-3 py-2 rounded">{userName}</span>):(<Link href="/login" className="bg-vertsauge text-white px-3 py-2 rounded">Se connecter</Link>)}
      </div>
      <div className="md:hidden">
        <button onClick={()=>setMenuOpen(!menuOpen)} aria-label="Menu">
          <svg className="w-7 h-7 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen?(<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>):(<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"/>)}
          </svg>
        </button>
      </div>
    </div>
    {menuOpen&&(<div className="md:hidden bg-creme shadow-lg flex flex-col items-center py-4 gap-4">
      <Links />
      <button onClick={()=>{setMenuOpen(false);onOpenJosette?.();}} className="bg-terracotta text-white px-4 py-2 rounded">Créer mon livre</button>
      {user?<span>{userName}</span>:<Link href="/login" onClick={()=>setMenuOpen(false)} className="bg-vertsauge text-white px-4 py-2 rounded">Se connecter</Link>}
    </div>)}
  </nav>);
}
