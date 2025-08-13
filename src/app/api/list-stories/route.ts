import { NextResponse } from 'next/server';
export async function GET(){
  const stories=[
    {id:1,titre:'Le Chat Magique',date_creation:'2025-08-10',contenu:'Il était une fois...'},
    {id:2,titre:'Aventure dans la Forêt',date_creation:'2025-08-09',contenu:'Par une belle journée...'},
  ];
  return NextResponse.json(stories);
}
