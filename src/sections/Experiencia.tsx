import { useEffect, useRef, useState } from 'react';

const experiencias = [
  {
    empresa: 'ResourceLDG',
    periodo: '2023 – Presente',
    titulo: 'Consultor en arquitectura de software e IA aplicada',
    logros: [
      'Estiba + Horizon: sistema de operaciones con humano en el circuito (Python/FastAPI, WhatsApp, transcripción local con Whisper, PostgreSQL, MCP) en producción para un pequeño negocio, con registro auditable y asistentes de IA que proponen mientras una persona aprueba.',
      'homelab: infraestructura como código con Ansible y Docker Compose, hardening CIS, respaldos, monitoreo y CI.',
      'panol-iot: control de acceso con ESP32 y trazabilidad, con un núcleo de máquina de estados y adaptadores MQTT/HTTP.',
      'Relevamiento del proceso, diseño de la arquitectura, integración con lo existente y acompañamiento de la implementación.'
    ]
  },
  {
    empresa: 'ISFT N.º 238',
    periodo: '2025 – Presente',
    titulo: 'Docente — Tecnicatura Superior en Internet de las Cosas y Sistemas Embebidos',
    logros: [
      'Materias 2026 (2.º año): Desarrollo de Sistemas de Inteligencia Artificial, Ciencia de Datos, Seguridad para IoT, Procesamiento de Aprendizaje Automático, PP2: Programación para IoT y Arquitectura del Nodo IoT.',
      'Coordinación de proyectos entre materias alrededor de un proyecto integrador común.'
    ]
  },
  {
    empresa: 'Dirección General de Cultura y Educación (PBA)',
    periodo: '2018 – Presente',
    titulo: 'Docente de informática y EMATP titular',
    logros: [
      'Enseñanza de informática, IoT e IA aplicada en educación técnica de la Provincia de Buenos Aires.',
      'EMATP titular en la EEST N.º 3, acompañando a estudiantes en proyectos tecnológicos prácticos.'
    ]
  },
  {
    empresa: 'Baby Back Shop',
    periodo: '2022 – 2026',
    titulo: 'QA Automation Engineer',
    logros: [
      'Primer rol de QA dedicado en una startup argentina de e-commerce: práctica de automatización construida desde cero.',
      'Estrategia de pruebas y armado de los entornos de test.',
      'Pruebas automatizadas end-to-end y de aceptación con Cucumber (BDD).'
    ]
  },
  {
    empresa: 'Walatic Desarrollos IoT',
    periodo: '2018 – 2022',
    titulo: 'IT Specialist',
    logros: [
      'Consultoría IT y análisis de sistemas para clientes de textil, construcción, comercio y tecnología, dentro de un estudio de desarrollo IoT.',
      'Soluciones con Python, FastAPI, Docker, JavaScript, Svelte y Linux; liderazgo de proyectos chicos de punta a punta.',
      'Calidad de software mediante testing y soporte técnico.'
    ]
  },
  {
    empresa: 'Bitnativo',
    periodo: '2017 – Presente',
    titulo: 'Diseño e implementación integral de plataforma digital',
    logros: [
      'Arquitectura backend, modelado de datos, seguridad, despliegue e infraestructura desde cero.',
      'Construcción y operación sostenida de una solución real en producción.',
      'Resolución de problemas de performance, disponibilidad y mantenimiento a lo largo del tiempo.',
      'Experiencia end-to-end: de la idea al sistema que funciona hoy.'
    ]
  },
  {
    empresa: 'Consultoría digital',
    periodo: '2017 – 2021',
    titulo: 'Tecnología aplicada a organizaciones',
    logros: [
      'Relevamiento de procesos, detección de fricciones y diseño de soluciones tecnológicas adaptadas.',
      'Implementación de herramientas y automatizaciones con foco en resultados medibles.',
      'Trabajo directo con equipos no técnicos para traducir necesidades en sistemas usables.'
    ]
  }
];

export function Experiencia() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    let pendiente = false;
    const medir = () => {
      pendiente = false;
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.6 - r.top) / r.height;
      setLineProgress(Math.max(0, Math.min(100, p * 100)));
    };
    const onScroll = () => {
      if (!pendiente) {
        pendiente = true;
        requestAnimationFrame(medir);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-16 sm:py-24 md:py-32 bg-black overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-10 sm:mb-14 md:mb-16">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            Trayectoria <span className="text-lime">profesional</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Central line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gray-2 md:-translate-x-1/2">
            <div 
              className="absolute top-0 left-0 w-full bg-lime shadow-glow"
              style={{ height: `${lineProgress}%` }}
            />
          </div>

          {/* Experience items */}
          <div className="space-y-8 sm:space-y-10 md:space-y-12 lg:space-y-16">
            {experiencias.map((exp, index) => {
              const isLeft = index % 2 === 0;
              
              return (
                <div 
                  key={index}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible 
                      ? 'translateX(0)' 
                      : `translateX(${isLeft ? '-50px' : '50px'})`,
                    transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.2 + 0.3}s`
                  }}
                >
                  {/* Timeline node */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 -translate-x-1/2 z-10">
                    <div 
                      className={`w-full h-full rounded-full bg-lime transition-all duration-500 ${
                        isVisible ? 'scale-100 shadow-glow' : 'scale-0'
                      }`}
                      style={{ transitionDelay: `${index * 0.2 + 0.5}s` }}
                    />
                  </div>

                  {/* Content card */}
                  <div className={`ml-10 sm:ml-12 md:ml-0 md:w-[45%] ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="group p-4 sm:p-6 md:p-8 rounded-2xl bg-gray-1 border border-gray-2/50 hover:border-lime/30 transition-all duration-500 hover:shadow-glow">
                      {/* Header */}
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="text-lime font-semibold text-lg">{exp.empresa}</span>
                        <span className="text-gray-3 text-xs sm:text-sm">{exp.periodo}</span>
                      </div>

                      <h3 className="text-white font-medium text-sm sm:text-base md:text-lg mb-4">
                        {exp.titulo}
                      </h3>

                      {/* Logros */}
                      <ul className="space-y-3">
                        {exp.logros.map((logro, logroIndex) => (
                          <li 
                            key={logroIndex}
                            className="flex items-start gap-3 text-gray-3 text-sm leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                            <span>{logro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
