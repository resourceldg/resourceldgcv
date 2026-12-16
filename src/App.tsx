import { Hero } from './sections/Hero';
import { PropuestaValor } from './sections/PropuestaValor';
import { LoQuePuedoAportar } from './sections/LoQuePuedoAportar';
import { Experiencia } from './sections/Experiencia';
import { Proyectos } from './sections/Proyectos';
import { NavProgreso } from './components/NavProgreso';
import { Capacidades } from './sections/Capacidades';
import { Enfoque } from './sections/Enfoque';
import { Docencia } from './sections/Docencia';
import { Formacion } from './sections/Formacion';
import { Seminarios } from './sections/Seminarios';
import { Idiomas } from './sections/Idiomas';
import { CTA } from './sections/CTA';
import { Footer } from './sections/Footer';
import './App.css';

function App() {
  return (
    <main className="relative bg-black min-h-screen">
      {/* Noise texture overlay */}
      <div className="noise-overlay" />
      <a href="#proyectos" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-lime focus:text-black">Saltar al contenido</a>
      <NavProgreso />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Propuesta de Valor */}
      <PropuestaValor />
      
      {/* Lo que puedo aportar */}
      <LoQuePuedoAportar />
      
      {/* Proyectos */}
      <Proyectos />

      {/* Experiencia */}
      <div id="experiencia" className="scroll-mt-20"><Experiencia /></div>
      
      {/* Capacidades */}
      <Capacidades />
      
      {/* Enfoque */}
      <Enfoque />
      
      {/* Docencia */}
      <div id="docencia" className="scroll-mt-20"><Docencia /></div>
      
      {/* Formación */}
      <Formacion />
      
      {/* Seminarios */}
      <Seminarios />
      
      {/* Idiomas */}
      <Idiomas />
      
      {/* CTA Final */}
      <div id="contacto" className="scroll-mt-20"><CTA /></div>
      
      {/* Footer */}
      <Footer />
    </main>
  );
}

export default App;
