import { certifications } from '../data/profile';
import { ShieldCheck } from 'lucide-react';

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-industrial-900 relative">
      
      {/* Título de la sección */}
      <div className="container mx-auto px-6 mb-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-industrial-800 rounded border border-industrial-700 text-safety">
            <ShieldCheck size={24} />
          </div>
          <span className="text-safety font-mono tracking-widest uppercase text-sm">Validación Técnica</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Certificaciones & Normativa
        </h2>
        <p className="text-slate-400 mt-4 max-w-2xl">
          Acreditaciones bajo estándares internacionales (ISO 18436-2, ASNT TC-1A) que garantizan diagnósticos precisos y confiables.
        </p>
      </div>

      {/* Grid de Tarjetas */}
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, index) => (
          <div 
            key={index}
            className="group bg-industrial-800 rounded-xl p-6 border border-industrial-700 hover:border-safety transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10"
          >
            <div className="flex justify-between items-start mb-6">
              {/* Icono dinámico */}
              <div className={`p-3 rounded-lg bg-industrial-900 border border-industrial-700 group-hover:border-safety/50 transition-colors ${cert.color}`}>
                <cert.icon size={24} />
              </div>
              
              {/* Badge de Nivel */}
              <span className="bg-industrial-900 text-slate-300 text-xs font-bold px-3 py-1 rounded-full border border-industrial-700">
                {cert.level}
              </span>
            </div>

            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-safety transition-colors">
              {cert.title}
            </h3>
            <div className="w-12 h-1 bg-industrial-700 rounded group-hover:bg-safety transition-colors duration-500"></div>
          </div>
        ))}
      </div>
    </section>
  );
}