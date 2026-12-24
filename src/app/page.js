import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Subtle Original Ambient Backdrop (dot matrix + soft teal/sky glow) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="dot-backdrop absolute inset-0" />
        <div className="animate-orb absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-teal-500/10 blur-[110px] dark:bg-teal-500/12" />
        <div className="animate-orb-delayed absolute top-1/3 -right-32 h-[400px] w-[400px] rounded-full bg-sky-500/10 blur-[120px] dark:bg-sky-500/11" />
      </div>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
