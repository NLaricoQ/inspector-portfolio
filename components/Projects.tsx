import { projects } from '../data/projects';
import { Github, ExternalLink, Code2, Terminal } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-industrial-900 border-t border-industrial-800">
      <div className="container mx-auto px-6">
        
        {/* Encabezado de Sección */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Proyectos Destacados
          </h2>
          <p className="text-slate-400 max-w-2xl">
            Soluciones de software enfocadas en la optimización de activos y automatización de procesos de mantenimiento.
          </p>
        </div>

        {/* Grid de Proyectos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <article 
              key={index} 
              className="bg-industrial-800 rounded-xl overflow-hidden border border-industrial-700 hover:border-safety transition-all duration-300 group flex flex-col"
            >
              
              {/* Simulación de Ventana de Código (Visual) */}
              <div className="h-40 bg-industrial-900 border-b border-industrial-700 p-4 relative overflow-hidden group-hover:bg-industrial-900/80 transition-colors">
                {/* Botones de ventana */}
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                
                {/* Código decorativo de fondo */}
                <div className="font-mono text-xs text-slate-600 space-y-1 opacity-50">
                  <p><span className="text-purple-400">import</span> {'{'} {project.title.split(' ')[0]} {'}'} <span className="text-purple-400">from</span> <span className="text-green-400">'./components'</span>;</p>
                  <p><span className="text-blue-400">const</span> status = <span className="text-orange-400">"{project.status}"</span>;</p>
                  <p><span className="text-blue-400">function</span> <span className="text-yellow-400">analyze</span>() {'{'}</p>
                  <p className="pl-4 text-slate-500">// Calculating FFT...</p>
                  <p className="pl-4 text-slate-500">// Check limits ISO-10816</p>
                  <p>{'}'}</p>
                </div>

                {/* Icono flotante */}
                <div className="absolute bottom-4 right-4 p-3 bg-industrial-800 rounded-lg border border-industrial-700 shadow-xl group-hover:scale-110 transition-transform group-hover:border-safety">
                  <Terminal className="text-safety" size={24} />
                </div>
              </div>

              {/* Contenido de la Tarjeta */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-industrial-500 uppercase tracking-wider border border-industrial-700 px-2 py-1 rounded">
                        {project.category}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        {project.status}
                    </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-safety transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 text-sm mb-6 flex-1 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium text-slate-300 bg-industrial-900 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Botones de Acción */}
                <div className="flex gap-4 pt-4 border-t border-industrial-700 mt-auto">
                  <button className="flex items-center gap-2 text-sm font-bold text-white hover:text-safety transition-colors">
                    <Github size={18} /> Código
                  </button>
                  <button className="flex items-center gap-2 text-sm font-bold text-white hover:text-safety transition-colors ml-auto">
                    Demo Live <ExternalLink size={18} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}