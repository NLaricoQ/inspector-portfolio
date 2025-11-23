import { Mail, Linkedin, FileText, Github, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <footer id="contact" className="bg-industrial-950 py-24 border-t border-industrial-800">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          
          {/* Lado Izquierdo: Llamada a la Acción */}
          <div className="text-center md:text-left max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              ¿Listo para modernizar el mantenimiento?
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              Estoy disponible para roles que requieran un perfil híbrido: 
              Análisis técnico en campo + Desarrollo de soluciones digitales.
            </p>
            
            {/* Botón Principal (CV) */}
            <a 
              href="#" // Aquí pondrás el link a tu PDF real después
              className="inline-flex items-center gap-3 bg-safety hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg shadow-orange-500/20 hover:scale-105"
            >
              <FileText size={20} />
              Descargar CV Completo
            </a>
          </div>

          {/* Lado Derecho: Datos de Contacto */}
          <div className="flex flex-col gap-6 w-full md:w-auto">
            
            <a href="mailto:tuemail@ejemplo.com" className="group flex items-center gap-4 p-4 bg-industrial-900 rounded-xl border border-industrial-800 hover:border-safety transition-colors">
              <div className="p-3 bg-industrial-800 rounded-full text-slate-300 group-hover:text-safety transition-colors">
                <Mail size={24} />
              </div>
              <div>
                <span className="block text-xs text-slate-500 uppercase tracking-wider font-bold">Email</span>
                <span className="text-white font-medium group-hover:text-safety transition-colors">tuemail@ejemplo.com</span>
              </div>
            </a>

            <a href="https://linkedin.com" target="_blank" className="group flex items-center gap-4 p-4 bg-industrial-900 rounded-xl border border-industrial-800 hover:border-safety transition-colors">
              <div className="p-3 bg-industrial-800 rounded-full text-slate-300 group-hover:text-blue-500 transition-colors">
                <Linkedin size={24} />
              </div>
              <div>
                <span className="block text-xs text-slate-500 uppercase tracking-wider font-bold">LinkedIn</span>
                <span className="text-white font-medium group-hover:text-blue-500 transition-colors">linkedin.com/in/tu-perfil</span>
              </div>
            </a>

            <a href="https://github.com" target="_blank" className="group flex items-center gap-4 p-4 bg-industrial-900 rounded-xl border border-industrial-800 hover:border-safety transition-colors">
              <div className="p-3 bg-industrial-800 rounded-full text-slate-300 group-hover:text-white transition-colors">
                <Github size={24} />
              </div>
              <div>
                <span className="block text-xs text-slate-500 uppercase tracking-wider font-bold">GitHub</span>
                <span className="text-white font-medium">github.com/tu-usuario</span>
              </div>
            </a>

          </div>
        </div>

        {/* Copyright */}
        <div className="mt-20 pt-8 border-t border-industrial-900 text-center text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} Inspector.Dev. Construido con Next.js 14, Tailwind y TypeScript.</p>
        </div>
      </div>
    </footer>
  );
}