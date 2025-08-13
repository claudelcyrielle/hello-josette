'use client';
import { useState } from 'react';
export default function TopBar(){
  const [closed,setClosed]=useState(false);
  if(closed) return null;
  return(<div className="w-full bg-vieuxrose/20 text-sm text-gray-700">
    <div className="container mx-auto px-4 py-2 flex items-center justify-between">
      <div>🎉 Promo de lancement : 10 histoires offertes en mode démo !</div>
      <div className="flex items-center gap-3">
        <select className="bg-white border border-gray-300 rounded px-2 py-1" defaultValue="fr" aria-label="Choisir la langue">
          <option value="fr">FR</option><option value="en">EN</option>
        </select>
        <button className="text-gray-500 hover:text-gray-800" onClick={()=>setClosed(true)} aria-label="Fermer le bandeau">✕</button>
      </div>
    </div>
  </div>);
}
