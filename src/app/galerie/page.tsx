import Navbar from '@/components/Navbar';
const items=[
  {t:'Aventure en forêt',c:'Histoire imaginée',img:''},
  {t:'Souvenirs de vacances',c:'Collection famille',img:''},
  {t:'Mon doudou héros',c:'Jeunesse',img:''},
];
export default function GaleriePage(){
  return(<>
    <Navbar />
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-terracotta mb-6">Galerie</h1>
      <p className="mb-6">Exemples de livres par thèmes (démos visuelles à compléter).</p>
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((x,i)=>(<div key={i} className="bg-white rounded shadow p-4">
          <div className="h-40 bg-gray-200 rounded mb-3" />
          <h3 className="font-semibold">{x.t}</h3>
          <p className="text-gray-600 text-sm">{x.c}</p>
        </div>))}
      </div>
    </div>
  </>);
}
