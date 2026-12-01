import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Results from "@/components/Results";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <Results />
        <Experience />
        <Projects />
        <Stack />
        <Contact />
      </main>
    </>
  );
}
