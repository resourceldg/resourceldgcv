import { useEffect, useRef } from 'react';

/**
 * «Del caos al sistema»: las partículas arrancan dispersas y se ordenan en una
 * red. El cursor funciona como el humano en el circuito: los nodos cercanos se
 * conectan a él y se iluminan. Por las aristas viajan pulsos (mensajes).
 * Con prefers-reduced-motion se dibuja un único cuadro estático.
 */

interface Node {
  x: number;
  y: number;
  hx: number; // posición de reposo (el «sistema»)
  hy: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
}

interface Pulse {
  a: number;
  b: number;
  t: number;
  speed: number;
}

const ACCENT = '95, 138, 114';
const INK = '52, 62, 70';
const LINK_DIST = 165;

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let edges: [number, number][] = [];
    let pulses: Pulse[] = [];
    const mouse = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let running = true;
    let start = performance.now();

    const init = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(40, Math.min(150, Math.floor((w * h) / 9000)));
      nodes = [];
      // Reposo en una grilla con jitter: orden sin rigidez
      const cols = Math.ceil(Math.sqrt((count * w) / h));
      const rows = Math.ceil(count / cols);
      for (let i = 0; i < count; i++) {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const hx = ((c + 0.5) / cols) * w + (Math.random() - 0.5) * (w / cols) * 0.8;
        const hy = ((r + 0.5) / rows) * h + (Math.random() - 0.5) * (h / rows) * 0.8;
        nodes.push({
          x: reduceMotion ? hx : Math.random() * w,
          y: reduceMotion ? hy : Math.random() * h,
          hx,
          hy,
          vx: 0,
          vy: 0,
          r: Math.random() * 1.4 + 0.6,
          phase: Math.random() * Math.PI * 2,
        });
      }
      edges = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].hx - nodes[j].hx, nodes[i].hy - nodes[j].hy);
          if (d < LINK_DIST) edges.push([i, j]);
        }
      }
      pulses = [];
      start = performance.now();
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      // 0 → 1 durante los primeros 2,4 s: el caos se vuelve sistema
      const order = reduceMotion ? 1 : Math.min(1, t / 2.4);
      const ease = 1 - Math.pow(1 - order, 3);

      ctx.clearRect(0, 0, w, h);

      // Física: resorte hacia el reposo + deriva suave + atracción al cursor
      for (const n of nodes) {
        if (!reduceMotion) {
          const drift = 6 * (1 - ease) + 3;
          const tx = n.hx + Math.sin(t * 0.4 + n.phase) * drift;
          const ty = n.hy + Math.cos(t * 0.35 + n.phase) * drift;
          n.vx += (tx - n.x) * 0.012 * (0.3 + ease);
          n.vy += (ty - n.y) * 0.012 * (0.3 + ease);
          if (mouse.active) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const d = Math.hypot(dx, dy);
            if (d < 180 && d > 1) {
              const f = (1 - d / 180) * 0.25;
              n.vx += (dx / d) * f;
              n.vy += (dy / d) * f;
            }
          }
          n.vx *= 0.88;
          n.vy *= 0.88;
          n.x += n.vx;
          n.y += n.vy;
        }
      }

      // Aristas del sistema
      ctx.lineWidth = 0.6;
      for (const [a, b] of edges) {
        const na = nodes[a];
        const nb = nodes[b];
        const d = Math.hypot(na.x - nb.x, na.y - nb.y);
        if (d > LINK_DIST * 1.25) continue;
        const alpha = (1 - d / (LINK_DIST * 1.25)) * 0.38 * ease;
        if (alpha <= 0.005) continue;
        ctx.strokeStyle = `rgba(${ACCENT}, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.stroke();
      }

      // Humano en el circuito: el cursor se conecta a los nodos cercanos
      if (mouse.active) {
        for (const n of nodes) {
          const d = Math.hypot(mouse.x - n.x, mouse.y - n.y);
          if (d < 160) {
            ctx.strokeStyle = `rgba(${INK}, ${(1 - d / 160) * 0.35})`;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 26);
        g.addColorStop(0, 'rgba(95,138,114,0.35)');
        g.addColorStop(1, 'rgba(95,138,114,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 26, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pulsos: mensajes que viajan por la red
      if (!reduceMotion && ease > 0.6 && edges.length) {
        if (pulses.length < 14 && Math.random() < 0.08) {
          const [a, b] = edges[Math.floor(Math.random() * edges.length)];
          pulses.push(Math.random() < 0.5 ? { a, b, t: 0, speed: 0.012 + Math.random() * 0.012 } : { a: b, b: a, t: 0, speed: 0.012 + Math.random() * 0.012 });
        }
        pulses = pulses.filter((p) => {
          p.t += p.speed;
          if (p.t >= 1) return false;
          const na = nodes[p.a];
          const nb = nodes[p.b];
          const x = na.x + (nb.x - na.x) * p.t;
          const y = na.y + (nb.y - na.y) * p.t;
          const g = ctx.createRadialGradient(x, y, 0, x, y, 6);
          g.addColorStop(0, `rgba(${ACCENT}, 0.9)`);
          g.addColorStop(1, `rgba(${ACCENT}, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, 6, 0, Math.PI * 2);
          ctx.fill();
          return true;
        });
      }

      // Nodos
      for (const n of nodes) {
        const tw = reduceMotion ? 0 : Math.sin(t * 1.6 + n.phase) * 0.2;
        const near = mouse.active ? Math.max(0, 1 - Math.hypot(mouse.x - n.x, mouse.y - n.y) / 160) : 0;
        const a = Math.min(1, 0.45 + tw + near * 0.5);
        ctx.fillStyle = near > 0 ? `rgba(${ACCENT}, ${a})` : `rgba(${INK}, ${a * 0.55})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + near * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      if (!running) return;
      draw(now);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = mouse.y >= 0 && mouse.y <= rect.height && e.pointerType !== 'touch';
    };
    const onLeave = () => {
      mouse.active = false;
    };
    const onResize = () => {
      init();
      if (reduceMotion) draw(performance.now());
    };

    init();
    if (reduceMotion) {
      draw(performance.now());
    } else {
      raf = requestAnimationFrame(loop);
    }

    // Pausa cuando la portada sale de pantalla o la pestaña se oculta
    const io = new IntersectionObserver(([entry]) => {
      if (reduceMotion) return;
      if (entry.isIntersecting && !running) {
        running = true;
        raf = requestAnimationFrame(loop);
      } else if (!entry.isIntersecting) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}
