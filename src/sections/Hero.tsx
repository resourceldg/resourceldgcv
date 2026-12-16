import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Mail, Linkedin, Github, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Starfield } from '@/components/Starfield';
import { ContactModal } from '@/components/ContactModal';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <section
        ref={containerRef}
        className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-black py-10 sm:py-0"
      >
        {/* Starfield background */}
        <Starfield />
        
        {/* Halo detrás del nombre para legibilidad sobre la red */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 45% 40% at 50% 50%, rgba(238,237,232,0.92), transparent 70%)' }} />

        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black pointer-events-none" />

        {/* Main content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Profile Photo */}
          <div 
            className="mb-6 sm:mb-8"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'scale(1)' : 'scale(0.8)',
              transition: 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
          >
            <div className="relative inline-block">
              <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-lime/30 shadow-glow mx-auto">
                <img 
                  src="/profile.png" 
                  alt="Lucas Daniel Gomez - ResourceLDG"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Brand badge */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-lime text-black text-xs font-bold px-3 py-1 rounded-full">
                @ResourceLDG
              </div>
            </div>
          </div>

          {/* Name */}
          <h1 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(40px)',
              transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.2s'
            }}
          >
            Lucas Daniel Gomez
          </h1>

          {/* Role */}
          <p 
            className="text-lg sm:text-xl md:text-2xl text-lime font-medium mb-6 max-w-3xl mx-auto"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateX(0)' : 'translateX(-50px)',
              transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.6s'
            }}
          >
            Arquitecto de sistemas e ideas · Mentor · Investigador independiente de IA
          </p>

          {/* Description */}
          <p
            className="text-base sm:text-lg text-gray-3 max-w-2xl mx-auto mb-7 sm:mb-10 leading-relaxed"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s'
            }}
          >
            <span className="block font-serif italic text-white text-lg sm:text-xl mb-3" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
              Tecnología, pensamiento y creación.
            </span>
            Exploro las relaciones entre inteligencia, tecnología y experiencia humana. Diseño arquitecturas
            de software, investigo sistemas inteligentes y acompaño a personas y organizaciones a transformar
            ideas complejas en proyectos reales.
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-7 sm:mb-12"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'scale(1)' : 'scale(0)',
              transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 1s'
            }}
          >
            <a href="#ideas">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-gray-2 text-white hover:bg-gray-1 hover:border-lime/50 font-semibold px-7 py-6 text-base">
                Explorar mis ideas
              </Button>
            </a>
            <a href="#proyectos">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-gray-2 text-white hover:bg-gray-1 hover:border-lime/50 font-semibold px-7 py-6 text-base">
                Conocer mis proyectos
              </Button>
            </a>
            <a href="#contacto">
              <Button size="lg" className="w-full sm:w-auto bg-lime text-black hover:bg-lime/90 font-semibold px-7 py-6 text-base hover:shadow-glow-lg">
                <MessageCircle className="w-5 h-5 mr-2" />
                Trabajemos juntos
              </Button>
            </a>
          </div>

          {/* Social Links */}
          <div 
            className="flex justify-center gap-6"
            style={{
              opacity: isLoaded ? 1 : 0,
              transition: 'opacity 0.6s ease-out 1.2s'
            }}
          >
            <button
              onClick={() => setIsContactModalOpen(true)}
              className="w-11 h-11 rounded-full bg-gray-1 flex items-center justify-center text-gray-3 hover:text-lime hover:bg-lime/10 transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </button>
            <a
              href="https://www.linkedin.com/in/lucasgomezcv/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-gray-1 flex items-center justify-center text-gray-3 hover:text-lime hover:bg-lime/10 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/resourceldg"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-gray-1 flex items-center justify-center text-gray-3 hover:text-lime hover:bg-lime/10 transition-all duration-300"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
            {/* Señal de continuidad: invita a bajar y desaparece al hacerlo */}
            <a
              href="#proyectos"
              aria-label="Bajar a los proyectos"
              className="scroll-cue mt-8 sm:mt-12 inline-flex flex-col items-center gap-2 text-gray-3 hover:text-lime transition-colors"
              style={{
                opacity: isLoaded && !scrolled ? 1 : 0,
                transform: `translateY(${isLoaded && !scrolled ? '0' : '12px'})`,
                transition: 'opacity .6s ease 1.6s, transform .6s ease 1.6s',
                pointerEvents: scrolled ? 'none' : 'auto',
              }}
              tabIndex={scrolled ? -1 : 0}
            >
              <span className="text-[11px] uppercase tracking-[0.25em]">Seguí bajando</span>
              <span className="relative w-6 h-10 rounded-full border border-current flex justify-center" aria-hidden="true">
                <span className="scroll-cue-dot mt-2 w-1 h-2 rounded-full bg-lime" />
              </span>
              <ChevronDown className="scroll-cue-chevron w-4 h-4 -mt-1" aria-hidden="true" />
            </a>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
      </section>

      {/* Contact Modal */}
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
    </>
  );
}
