import { useEffect, useRef, useState } from 'react';

/**
 * Ideas y libro en escritura. Solo el hecho del libro (sin título, editorial,
 * fecha ni capítulos). Nada publicado que no exista. Las preguntas quedan para
 * cuando Lucas las escriba con su voz.
 */

export function Ideas() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="ideas" className="scroll-mt-20 relative py-16 sm:py-24 bg-black">
      <div
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(30px)', transition: 'all .9s cubic-bezier(0.16,1,0.3,1)' }}
      >
        <p className="text-xs uppercase tracking-[0.2em] text-lime mb-4">Ideas · Libro en escritura</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-8">
          La arquitectura de software es una de las formas en que pienso. <span className="text-lime">No la única.</span>
        </h2>
        <p className="text-gray-3 text-base sm:text-lg leading-relaxed">
          Estoy escribiendo un libro que explora la ontología de la inteligencia artificial y la relación entre inteligencia,
          memoria, creatividad y experiencia humana. Todavía está en proceso.
        </p>
        <p className="mt-8 text-gray-3">
          Si estos temas te interesan desde la investigación, la docencia o el arte,{' '}
          <a href="#contacto" className="text-lime underline underline-offset-4 hover:no-underline">
            conversemos
          </a>
          .
        </p>
      </div>
    </section>
  );
}
