import { Hero } from './sections/Hero';
import { PropuestaValor } from './sections/PropuestaValor';
import { LoQuePuedoAportar } from './sections/LoQuePuedoAportar';
import { Experiencia } from './sections/Experiencia';
import { Proyectos } from './sections/Proyectos';
import { Disciplinas } from './sections/Disciplinas';
import { Ideas } from './sections/Ideas';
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
      <a href="#disciplinas" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-lime focus:text-black">Saltar al contenido</a>
      <NavProgreso />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Manifiesto */}
      <PropuestaValor />

      {/* Un pensamiento, múltiples disciplinas */}
      <Disciplinas />

      {/* Ideas y libro en escritura */}
      <Ideas />

      {/* Proyectos */}
      <Proyectos />

      {/* Enseñanza y mentoría */}
      <div id="docencia" className="scroll-mt-20"><Docencia /></div>

      {/* Trabajemos juntos */}
      <div id="servicios" className="scroll-mt-20"><LoQuePuedoAportar /></div>

      {/* Trayectoria profesional (CV clásico) */}
      <div id="experiencia" className="scroll-mt-20"><Experiencia /></div>

      {/* Capacidades */}
      <Capacidades />

      {/* Enfoque */}
      <Enfoque />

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
