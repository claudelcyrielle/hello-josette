'use client';
import { useState } from 'react';
type Props={isOpen:boolean;onClose:()=>void;onSend:(text:string)=>void;};
export default function AssistantJosette({isOpen,onClose,onSend}:Props){
  const [input,setInput]=useState(''); const [isListening,setIsListening]=useState(false);
  const startListening=()=>{
    if(typeof window==='undefined') return;
    const w:any=window;
    if(!('webkitSpeechRecognition' in w)){ alert("La reconnaissance vocale n'est pas supportée (essaie Chrome)."); return; }
    const rec=new w.webkitSpeechRecognition(); rec.lang='fr-FR'; rec.continuous=false; rec.interimResults=false;
    rec.onstart=()=>setIsListening(true);
    rec.onresult=(e:any)=>{ const text=e.results?.[0]?.[0]?.transcript??''; setInput(text); };
    rec.onend=()=>setIsListening(false);
    rec.start();
  };
  if(!isOpen) return null;
  return(<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg relative">
      <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-gray-800" aria-label="Fermer">✕</button>
      <h2 className="text-2xl font-bold text-terracotta mb-4">Crée ton livre avec Josette 📖</h2>
      <textarea className="w-full border border-gray-300 rounded p-3 mb-4" rows={4} placeholder="Écris ou dicte ton idée d'histoire..." value={input} onChange={(e)=>setInput(e.target.value)} />
      <div className="flex justify-between">
        <button onClick={startListening} className={`px-4 py-2 rounded text-white ${isListening?'bg-vieuxrose':'bg-vertsauge'}`}>🎤 {isListening?'Enregistrement…':'Parler'}</button>
        <button onClick={()=>{ if(input.trim()){ onSend(input); setInput(''); } }} className="bg-terracotta px-4 py-2 rounded text-white">Envoyer</button>
      </div>
    </div>
  </div>);
}
