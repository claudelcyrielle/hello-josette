import Navbar from '@/components/Navbar';
export default function ContactPage(){
  return(<>
    <Navbar />
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-terracotta mb-6">Contact</h1>
      <form className="bg-white rounded shadow p-6 max-w-xl">
        <label className="block mb-2 font-semibold">Objet</label>
        <input className="w-full border rounded p-2 mb-4" placeholder="Votre sujet" />
        <label className="block mb-2 font-semibold">Message</label>
        <textarea className="w-full border rounded p-2 mb-4" rows={6} placeholder="Votre message..." />
        <button className="bg-vertsauge text-white px-4 py-2 rounded">Envoyer</button>
      </form>
    </div>
  </>);
}
