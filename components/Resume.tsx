import { experience, education } from '../data/profile';
import { Briefcase, GraduationCap, Download, Calendar } from 'lucide-react';

export default function Resume() {
  return (
    <section id="resume" className="py-24 bg-slate-50 text-industrial-900">
      <div className="container mx-auto px-6">
        
        {/* Encabezado del CV */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-industrial-900 mb-2">
              Trayectoria Profesional
            </h2>
            <p className="text-slate-600">
              Mi evolución técnica desde el campo hasta el código.
            </p>
          </div>
          
          {/* Botón de Descarga Destacado */}
          <a 
            href="/cv-inspector.pdf" // <--- IMPORTANTE: Nombre de tu archivo PDF
            download="CV_Inspector_FullStack.pdf"
            className="flex items-center gap-2 bg-industrial-900 hover:bg-industrial-800 text-white px-6 py-3 rounded-xl font-bold transition shadow-xl hover:-translate-y-1"
          >
            <Download size={20} className="text-safety" />
            Descargar PDF
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Columna Experiencia */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                <Briefcase size={24} />
              </div>
              <h3 className="text-2xl font-bold">Experiencia Laboral</h3>
            </div>

            <div className="space-y-8 border-l-2 border-slate-200 ml-3 pl-8 relative">
              {experience.map((job, index) => (
                <div key={index} className="relative">
                  {/* Punto de la línea de tiempo */}
                  <span className="absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-white bg-safety"></span>
                  
                  <h4 className="text-xl font-bold text-industrial-900">{job.role}</h4>
                  <p className="text-industrial-500 font-semibold mb-2">{job.company}</p>
                  <div className="flex items-center gap-2 text-sm text-slate-500 mb-4 font-mono">
                    <Calendar size={14} />
                    {job.period}
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    {job.description}
                  </p>
                  {/* Logros (Puntos) */}
                  <ul className="list-disc list-inside space-y-1">
                    {job.achievements.map((achievement, i) => (
                      <li key={i} className="text-sm text-slate-600 marker:text-safety">
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Columna Educación */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-2xl font-bold">Formación Académica</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-blue-200 transition">
                  <h4 className="text-lg font-bold text-industrial-900">{edu.degree}</h4>
                  <p className="text-slate-500">{edu.institution}</p>
                  <p className="text-sm text-safety mt-2 font-mono">{edu.period}</p>
                </div>
              ))}
            </div>
            
            {/* Nota adicional */}
            <div className="mt-8 p-6 bg-industrial-900 rounded-xl text-white">
              <h4 className="font-bold mb-2 text-safety">¿Por qué este perfil híbrido?</h4>
              <p className="text-sm text-slate-300">
                La ingeniería me enseñó el <strong>qué</strong> medir. La programación me dio las herramientas para automatizar el <strong>cómo</strong> analizarlo.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}