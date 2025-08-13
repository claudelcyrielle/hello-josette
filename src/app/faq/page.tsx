import Navbar from '@/components/Navbar';
const faqs=[
  {q:'Est-ce pour les enfants ?',a:'Oui, Josette adapte le ton à l’âge et au vocabulaire.'},
  {q:'Puis-je utiliser mes photos ?',a:'Oui. Et vous pouvez aussi choisir un style illustré homogène.'},
  {q:'Comment fonctionnent les crédits ?',a:'Chaque génération d’image/texte consomme un petit nombre de crédits.'},
];
export default function FAQPage(){
  return(<>
    <Navbar />
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-terracotta mb-6">FAQ</h1>
      <div className="space-y-5">
        {faqs.map(f=>(<details key={f.q} className="bg-white rounded p-4 shadow">
          <summary className="font-semibold cursor-pointer">{f.q}</summary>
          <p className="mt-2 text-gray-700">{f.a}</p>
        </details>))}
      </div>
    </div>
  </>);
}
