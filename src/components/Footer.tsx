import Link from 'next/link';
export default function Footer(){
  return(<footer className="bg-white border-t mt-20">
    <div className="container mx-auto px-4 py-10 grid md:grid-cols-3 gap-8 text-sm">
      <div><h4 className="font-semibold mb-3">À propos</h4>
        <ul className="space-y-2">
          <li><Link href="/qui-est-josette" className="hover:underline">Histoire de Josette</Link></li>
          <li><Link href="/comment-ca-marche" className="hover:underline">Comment ça marche</Link></li>
          <li><Link href="/galerie" className="hover:underline">Galerie</Link></li>
        </ul></div>
      <div><h4 className="font-semibold mb-3">Support</h4>
        <ul className="space-y-2">
          <li><Link href="/faq" className="hover:underline">FAQ</Link></li>
          <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          <li><a href="#" className="hover:underline">Politique de confidentialité</a></li>
          <li><a href="#" className="hover:underline">Mentions légales</a></li>
        </ul></div>
      <div><h4 className="font-semibold mb-3">Suivez-nous</h4>
        <div className="flex gap-3">
          <a href="#" aria-label="Instagram" className="hover:underline">Instagram</a>
          <a href="#" aria-label="TikTok" className="hover:underline">TikTok</a>
          <a href="#" aria-label="YouTube" className="hover:underline">YouTube</a>
        </div>
        <p className="text-gray-500 mt-4">© {new Date().getFullYear()} Hello Josette</p>
      </div>
    </div>
  </footer>);
}
