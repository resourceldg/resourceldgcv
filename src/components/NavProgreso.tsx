import { useEffect, useState } from 'react';

const enlaces = [
  { href: '#ideas', label: 'Ideas' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#docencia', label: 'Mentoría' },
  { href: '#experiencia', label: 'Trayectoria' },
  { href: '#contacto', label: 'Contacto' },
];

/** Barra de progreso de lectura + menú que aparece al dejar la portada. */
export function NavProgreso() {
  const [progreso, setProgreso] = useState(0);
  const [visible, setVisible] = useState(false);
  const [activo, setActivo] = useState('');

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgreso(max > 0 ? window.scrollY / max : 0);
      setVisible(window.scrollY > window.innerHeight * 0.7);
      let actual = '';
      for (const e of enlaces) {
        const el = document.querySelector(e.href);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) actual = e.href;
      }
      setActivo(actual);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none" aria-hidden="true">
        <div className="h-full bg-lime origin-left shadow-glow" style={{ transform: `scaleX(${progreso})` }} />
      </div>
      <nav
        aria-label="Secciones"
        className="fixed top-4 left-1/2 z-40 -translate-x-1/2 transition-all duration-500"
        style={{ opacity: visible ? 1 : 0, transform: `translate(-50%, ${visible ? '0' : '-20px'})`, pointerEvents: visible ? 'auto' : 'none' }}
      >
        <ul className="flex items-center gap-1 px-2 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-gray-2/70 text-xs sm:text-sm">
          {enlaces.map((e) => (
            <li key={e.href}>
              <a
                href={e.href}
                tabIndex={visible ? 0 : -1}
                aria-current={activo === e.href ? 'true' : undefined}
                className={`block px-3 py-1.5 rounded-full transition-colors ${
                  activo === e.href ? 'bg-lime text-black font-medium' : 'text-gray-3 hover:text-white'
                }`}
              >
                {e.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
