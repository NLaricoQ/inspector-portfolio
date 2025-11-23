import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import Resume from "@/components/Resume"; // <--- Importar
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-industrial-900 text-white selection:bg-safety selection:text-white">
      <Navbar />
      <Hero />
      <TechStack />
      <Certifications />
      <Projects />
      <Resume />  
      <Contact />
    </main>
  );
}