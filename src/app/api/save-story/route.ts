import { NextResponse } from 'next/server';
export async function POST(req:Request){
  const body=await req.json().catch(()=>({}));
  console.log('💾 [DEMO] Histoire sauvegardée :', body?.title, body?.content);
  return NextResponse.json({success:true,message:'Histoire sauvegardée (mode démo)'});
}
