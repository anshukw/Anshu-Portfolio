import Backdrop from './components/Backdrop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Services from './components/Services';
import Stack from './components/Stack';
import Experience from './components/Experience';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useScrollReveal } from './hooks';

export default function App() {
  useScrollReveal();

  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink"
      >
        Skip to content
      </a>
      <Backdrop />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Services />
        <div className="release" aria-hidden="true" />
        <Stack />
        <Experience />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
