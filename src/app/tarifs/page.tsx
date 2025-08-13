import Navbar from '@/components/Navbar';
export default function TarifsPage(){
  const plans=[
    {name:'Découverte',price:'0 €',features:['Mode démo','Histoires d’essai','Sans carte bancaire']},
    {name:'Crédits',price:'À la carte',features:['Crédits illustrations','Export PDF','Priorité standard']},
    {name:'Abonnement',price:'€/mois',features:['Histoires illimitées*','Banque de styles','Priorité + support']},
  ];
  return(<>
    <Navbar />
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-terracotta mb-6">Tarifs</h1>
      <p className="mb-8 text-gray-700">Explication du fonctionnement par jetons / formules (démo).</p>
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map(p=>(<div key={p.name} className="bg-white rounded-xl shadow p-6">
          <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
          <div className="text-3xl font-bold mb-4">{p.price}</div>
          <ul className="space-y-2 text-gray-700">{p.features.map(f=><li key={f}>• {f}</li>)}</ul>
          <button className="mt-6 bg-terracotta text-white px-4 py-2 rounded">Choisir</button>
        </div>))}
      </div>
      <p className="text-xs text-gray-500 mt-4">*Selon politique d’usage équitable.</p>
    </div>
  </>);
}
