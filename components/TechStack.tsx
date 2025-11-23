export default function TechStack() {
  const techs = [
    "Next.js 14", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "React"
  ];

  return (
    <section className="py-10 border-y border-industrial-800 bg-industrial-900/50">
      <div className="container mx-auto px-6">
        <p className="text-center text-slate-500 text-sm font-mono mb-6 uppercase tracking-widest">
          Potenciado por Tecnología Moderna
        </p>
        <div className="flex flex-wrap justify-center gap-4 md:gap-12 opacity-70">
          {techs.map((tech) => (
            <span key={tech} className="text-xl md:text-2xl font-bold text-slate-400 hover:text-white transition-colors cursor-default">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}