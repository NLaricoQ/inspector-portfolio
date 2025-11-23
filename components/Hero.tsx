import { profile } from '../data/profile';
import { ArrowRight, Database, Cpu } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      
      {/* Fondo con efectos de luz */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-safety rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-industrial-800 border border-industrial-700 text-safety text-xs font-mono mb-6">
            <span className="w-2 h-2 rounded-full bg-safety animate-pulse"></span>
            SISTEMAS OPERATIVOS
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Mantenimiento <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              
            </span>
          </h1>
          
          <p className="text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl">
            {profile.description}
            <br/>
            Combino <span className="text-white font-semibold">Next.js</span> con <span className="text-white font-semibold">Análisis Vibracional</span>.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-safety hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold transition flex items-center gap-2 shadow-lg shadow-orange-500/20">
              Ver Portafolio <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 rounded-xl font-bold text-white border border-industrial-700 hover:bg-industrial-800 transition flex items-center gap-2">
              <Database size={20} className="text-blue-400"/>
              Stack Tecnológico
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}