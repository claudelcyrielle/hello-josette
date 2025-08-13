import './globals.css';
import type { Metadata } from 'next';
import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
export const metadata: Metadata = { title:'Hello Josette', description:'Crée ton livre en quelques clics avec Josette' };
export default function RootLayout({children}:{children:React.ReactNode}){
  return(<html lang="fr"><body className="min-h-screen flex flex-col">
    <TopBar /><main className="flex-1">{children}</main><Footer /></body></html>);
}
