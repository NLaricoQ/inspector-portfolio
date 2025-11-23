import Link from 'next/link';
import { Activity } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-industrial-900/80 backdrop-blur-md border-b border-industrial-700">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl group">
          <div className="p-2 bg-industrial-800 rounded-lg border border-industrial-700 group-hover:border-safety transition-colors">
            <Activity size={20} className="text-safety" />
          </div>
          <span>Nelson<span className="text-industrial-500">Larico</span></span>
        </Link>

        {/* Menú Desktop */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
          <Link href="#skills" className="hover:text-white transition-colors">Habilidades</Link>
          <Link href="#projects" className="hover:text-white transition-colors">Proyectos</Link>
          <Link href="#experience" className="hover:text-white transition-colors">Experiencia Laboral</Link>
        </div>

        {/* Botón Acción */}
        <Link 
          href="#contact" 
          className="bg-industrial-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-bold transition-all shadow-lg shadow-blue-500/20"
        >
          Contactar
        </Link>
      </div>
    </nav>
  );
}