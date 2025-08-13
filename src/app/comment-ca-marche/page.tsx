import Navbar from '@/components/Navbar';
export default function CommentCaMarchePage(){
  const steps=[
    {title:'1. Racontez',text:'Écrivez (ou dictez) vos idées : personnages, moments, émotions.'},
    {title:'2. Josette structure',text:'Elle organise votre histoire pour l’âge choisi.'},
    {title:'3. Illustrez',text:'Choisissez un style graphique et générez des images.'},
    {title:'4. Éditez',text:'Ajustez le texte, la mise en page et regénérez si besoin.'},
    {title:'5. Exportez',text:'Téléchargez en PDF/ePub ou demandez une impression.'},
  ];
  return(<>
    <Navbar />
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-terracotta mb-6">Comment ça marche ?</h1>
      <div className="grid md:grid-cols-5 gap-6">
        {steps.map(s=>(<div key={s.title} className="bg-white rounded-lg p-5 shadow">
          <h3 className="font-semibold mb-2">{s.title}</h3><p className="text-gray-700">{s.text}</p>
        </div>))}
      </div>
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-3">Vidéo explicative</h2>
        <div className="aspect-video bg-gray-200 rounded flex items-center justify-center">
          <span className="text-gray-500">Intégrez votre vidéo ici</span>
        </div>
      </div>
    </div>
  </>);
}
