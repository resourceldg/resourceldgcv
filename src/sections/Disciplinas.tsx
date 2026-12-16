import { useEffect, useRef, useState } from 'react';
import { Boxes, GraduationCap, BookOpen, Sprout } from 'lucide-react';

/**
 * «Un pensamiento, múltiples disciplinas»: cada faceta con su evidencia real.
 * Regla: solo lo que existe y se puede revisar; lo que está en curso se dice en curso.
 */
const facetas = [
  {
    icon: Boxes,
    titulo: 'Arquitectura',
    idea: 'Diseñar sistemas donde las personas y la IA comparten decisiones, con trazabilidad.',
    evidencia: 'Estiba + Horizon, en producción',
    href: './casos/estiba/',
  },
  {
    icon: GraduationCap,
    titulo: 'Enseñanza y mentoría',
    idea: 'Hacer comprensible lo complejo: IoT, IA aplicada y ciencia de datos en la educación técnica.',
    evidencia: 'Docente desde 2018 · ISFT N.º 238 · cuadernos abiertos',
    href: 'https://github.com/resourceldg/ia-iot-cuadernos',
  },
  {
    icon: BookOpen,
    titulo: 'Pensamiento',
    idea: 'Preguntarse qué es la inteligencia, qué es la memoria y qué lugar ocupa la experiencia humana.',
    evidencia: 'Libro en escritura',
    href: '#ideas',
  },
  {
    icon: Sprout,
    titulo: 'Creación con propósito',
    idea: 'Tecnología como infraestructura pública: accesible, local y sin barreras.',
    evidencia: 'HearMe, proyecto abierto en etapa inicial',
    href: 'https://github.com/resourceldg/hearme',
  },
];

export function Disciplinas() {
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
      { threshold: 0.15 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="disciplinas" className="scroll-mt-20 relative py-16 sm:py-24 bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Un pensamiento, <span className="text-lime">múltiples disciplinas</span>
          </h2>
          <p className="text-gray-3 max-w-2xl mx-auto">
            No son actividades separadas: son formas distintas de trabajar la misma pregunta.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {facetas.map((f, i) => {
            const externo = f.href.startsWith('http');
            return (
              <li
                key={f.titulo}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(30px)',
                  transition: `all .8s cubic-bezier(0.16,1,0.3,1) ${i * 0.1}s`,
                }}
              >
                <a
                  href={f.href}
                  {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex flex-col h-full p-6 rounded-2xl bg-gray-1 shadow-glow hover:shadow-glow-lg transition-shadow"
                >
                  <span className="w-11 h-11 rounded-full bg-black shadow-glow flex items-center justify-center text-lime mb-5" aria-hidden="true">
                    <f.icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-white text-lg font-semibold mb-2">{f.titulo}</h3>
                  <p className="text-gray-3 text-sm leading-relaxed flex-1">{f.idea}</p>
                  <p className="mt-5 pt-4 border-t border-gray-2 text-xs text-gray-3">
                    <span className="uppercase tracking-[0.15em] text-lime">Evidencia</span>
                    <span className="block mt-1 text-white group-hover:underline underline-offset-4">{f.evidencia}</span>
                  </p>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
