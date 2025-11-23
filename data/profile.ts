import { Activity, Zap, Search, Eye, Droplets, Magnet, Wind } from 'lucide-react';

export const profile = {
  name: "Noe Nelson Larico Quispetupac", // ¡Cámbialo por tu nombre real!
  role: "Inspector Predictivo, NDT II",
  description: "Inspector Predictivo en Análisis Vibracional y Termografía Categoría I y Ensayos No Destructivos NIVEL II. Transformo diagnósticos técnicos en soluciones digitales de alto valor.",
};

export const certifications = [
  {
    title: "Análisis Vibracional",
    level: "Categoría I",
    icon: Activity,
    color: "text-blue-400"
  },
  {
    title: "Termografía",
    level: "Nivel I",
    icon: Zap,
    color: "text-orange-400"
  },
  {
    title: "Ultrasonido (UT)",
    level: "Nivel II",
    icon: Search,
    color: "text-green-400"
  },
  {
    title: "Inspección Visual (VT)",
    level: "Nivel II",
    icon: Eye,
    color: "text-yellow-400"
  },
  {
    title: "Líquidos Penetrantes",
    level: "Nivel II",
    icon: Droplets,
    color: "text-purple-400"
  },
  {
    title: "Partículas Magnéticas",
    level: "Nivel II",
    icon: Magnet,
    color: "text-red-400"
  },
  {
    title: "Pruebas de Fuga (LT)",
    level: "Nivel II",
    icon: Wind,
    color: "text-cyan-400"
  },
];
export const experience = [
  {
    company: "Empresa Minera / Industrial A",
    role: "Inspector Predictivo Líder",
    period: "2021 - Presente",
    description: "Lidero el plan de mantenimiento basado en condición (CBM) para flota de equipos críticos. Implementé dashboard en Next.js para visualizar KPIs de vibración en tiempo real, reduciendo paradas no programadas en un 15%.",
    achievements: ["Certificación ISO 18436-2 obtenida", "Desarrollo de software interno de reportes"]
  },
  {
    company: "Servicios de Ingeniería B",
    role: "Técnico NDT Nivel II",
    period: "2018 - 2021",
    description: "Ejecución de ensayos no destructivos (UT, PT, MT) en soldaduras estructurales y tuberías. Generación de reportes técnicos y cumplimiento de normativas ASNT.",
    achievements: ["0 accidentes en 3 años", "Ascenso a supervisor de cuadrilla"]
  },
];

export const education = [
  {
    institution: "Universidad Tecnológica",
    degree: "Ingeniería Mecánica / Industrial",
    period: "2014 - 2018",
  },
  {
    institution: "Instituto de Programación",
    degree: "Full Stack Web Development",
    period: "2023",
  }
];