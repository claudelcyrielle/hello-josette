import Navbar from '@/components/Navbar';
export default function QuiEstJosettePage(){
  return(<>
    <Navbar />
    <section className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-terracotta mb-6">Qui est Josette ?</h1>
      <p className="max-w-3xl leading-8">
        Josette est l’âme chaleureuse du site : une guide bienveillante qui vous aide à transformer
        vos souvenirs en livres illustrés uniques. Elle vous pose les bonnes questions, vous inspire
        un ton et un style, et propose des idées d’illustrations adaptées aux moments que vous racontez.
      </p>
    </section>
  </>);
}
