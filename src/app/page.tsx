'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import AssistantJosette from '@/components/AssistantJosette';
export default function HomePage(){
  const [isAssistantOpen,setIsAssistantOpen]=useState(false);
  const handleSend=async(text:string)=>{
    if(!text.trim()) return;
    const res=await fetch('/api/generate-story',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:text})});
    const data=await res.json(); alert(`Histoire générée :\n\n${data.story}`);
  };
  return(<>
    <Navbar onOpenJosette={()=>setIsAssistantOpen(true)} />
    <section className="bg-creme py-20 text-center">
      <h1 className="text-4xl font-bold mb-4 text-terracotta">Crée ton livre en quelques clics</h1>
      <p className="mb-6 text-lg">Avec la douceur de Josette, ton histoire prend vie en texte et en images.</p>
      <button onClick={()=>setIsAssistantOpen(true)} className="bg-terracotta text-white px-6 py-3 rounded">Commencer</button>
    </section>
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-8">Josette vous guide pas à pas</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded p-5 shadow"><h3 className="font-semibold mb-2">1. Racontez</h3><p>Écrivez ou dictez votre histoire.</p></div>
        <div className="bg-white rounded p-5 shadow"><h3 className="font-semibold mb-2">2. Structure & Images</h3><p>Josette structure le texte et propose des illustrations.</p></div>
        <div className="bg-white rounded p-5 shadow"><h3 className="font-semibold mb-2">3. Éditez & Exportez</h3><p>Ajustez la mise en page puis exportez.</p></div>
      </div>
    </section>
    <AssistantJosette isOpen={isAssistantOpen} onClose={()=>setIsAssistantOpen(false)} onSend={handleSend} />
  </>);
}
