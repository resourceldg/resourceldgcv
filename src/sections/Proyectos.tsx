import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';

const proyectos = [
  {
    nombre: 'Estiba + Horizon',
    estado: 'En producción',
    resumen:
      'Sistema de operaciones con humano en el circuito para un pequeño negocio: mensajes de WhatsApp, transcripción local, registro auditable y asistentes de IA que proponen mientras una persona aprueba.',
    tags: ['Python', 'FastAPI', 'WhatsApp', 'Whisper local', 'PostgreSQL', 'MCP'],
    href: './casos/estiba/' as string | null,
    caso: true,
  },
  {
    nombre: 'homelab',
    estado: 'Código abierto',
    resumen:
      'Servidor propio reproducible como código: hardening CIS, red privada, monitoreo, respaldos y CI.',
    tags: ['Ansible', 'Docker Compose', 'CIS', 'Tailscale', 'Monitoreo'],
    href: 'https://github.com/resourceldg/homelab',
    caso: false,
  },
  {
    nombre: 'panol-iot',
    estado: 'Código abierto',
    resumen:
      'Control de acceso y trazabilidad para un pañol escolar: núcleo de máquina de estados puro y adaptadores MQTT/HTTP.',
    tags: ['ESP32', 'MQTT', 'HTTP', 'Máquina de estados'],
    href: 'https://github.com/resourceldg/panol-iot',
    caso: false,
  },
  {
    nombre: 'ia-iot-cuadernos',
    estado: 'Material docente abierto',
    resumen:
      'Cuadernos para enseñar IA aplicada a IoT: agentes, ciclo de vida del dato, redes neuronales desde cero y un modelo de lenguaje entrenado en CPU. Sin GPU y sin conexión.',
    tags: ['Jupyter', 'Python', 'IA', 'ISFT N.º 238'],
    href: 'https://github.com/resourceldg/ia-iot-cuadernos',
    caso: false,
  },
];

function Card({ p, index, visible }: { p: (typeof proyectos)[number]; index: number; visible: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const body = (
    <div
      ref={ref}
      onMouseMove={onMove}
      className="spotlight-card group relative h-full p-6 sm:p-8 rounded-2xl bg-gray-1 border border-gray-2/60 overflow-hidden transition-colors duration-500 hover:border-lime/40"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${index * 0.12}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${index * 0.12}s, border-color .5s`,
      }}
    >
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className="block text-xs uppercase tracking-[0.18em] text-lime/80 mb-2">{p.estado}</span>
            <h3 className="text-xl sm:text-2xl font-semibold text-white">{p.nombre}</h3>
          </div>
          <span className="shrink-0 w-10 h-10 rounded-full border border-gray-2 flex items-center justify-center text-gray-3 group-hover:text-lime group-hover:border-lime/50 transition-colors">
            {p.href ? <ArrowUpRight className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
          </span>
        </div>
        <p className="text-gray-3 text-sm sm:text-base leading-relaxed mb-6 flex-1">{p.resumen}</p>
        {p.caso && <span className="text-sm font-medium text-lime mb-4">Leer el caso de estudio (en inglés) →</span>}
        <ul className="flex flex-wrap gap-2" aria-label="Tecnologías">
          {p.tags.map((t) => (
            <li key={t} className="text-xs px-2.5 py-1 rounded-full bg-black/60 border border-gray-2 text-gray-3">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return p.href ? (
    <a
      href={p.href}
      {...(p.caso ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
      className="block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime"
      aria-label={p.caso ? `${p.nombre}: caso de estudio` : `${p.nombre} en GitHub`}
    >
      {body}
    </a>
  ) : (
    body
  );
}

export function Proyectos() {
  const sectionRef = useRef<HTMLElement>(null);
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
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="proyectos" className="scroll-mt-20 relative py-16 sm:py-24 md:py-32 bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Sistemas <span className="text-lime">funcionando</span>
          </h2>
          <p className="text-gray-3 max-w-2xl mx-auto">
            Proyectos reales: un sistema en producción, código abierto y material docente que se puede revisar.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {proyectos.map((p, i) => (
            <Card key={p.nombre} p={p} index={i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
