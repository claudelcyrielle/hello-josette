import { NextResponse } from 'next/server';
export async function POST(req:Request){
  const body=await req.json().catch(()=>({})); const prompt=body?.prompt??'';
  const story=`
Voici ton histoire à partir de : "${prompt}"

Il était une fois un petit héros plein de courage qui vivait
dans un village paisible. Chaque jour, il rêvait de vivre de
grandes aventures... jusqu'au jour où Josette frappa à sa porte.
Ensemble, ils partirent à la découverte d'un monde merveilleux.
`; return NextResponse.json({story});
}
