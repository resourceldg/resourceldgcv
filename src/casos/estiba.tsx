import { StrictMode, useEffect, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, Github, Linkedin, MessageCircle } from 'lucide-react';
import '../index.css';

/* ---------- piezas ---------- */

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-gray-1 border border-gray-2/60">
      <div className="text-3xl sm:text-4xl font-bold text-lime mb-2 tabular-nums">{value}</div>
      <div className="text-gray-3 text-sm leading-relaxed">{label}</div>
    </div>
  );
}

function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-2xl sm:text-3xl font-bold text-white mt-16 sm:mt-20 mb-6">
      {children}
    </h2>
  );
}

function Box({ title, items, accent = false }: { title: string; items: string[]; accent?: boolean }) {
  return (
    <div className={`rounded-2xl p-4 sm:p-5 border ${accent ? 'border-lime/50 bg-lime/[0.06] shadow-glow' : 'border-gray-2 bg-gray-1'}`}>
      <div className={`font-semibold mb-2 ${accent ? 'text-lime' : 'text-white'}`}>{title}</div>
      <ul className="text-gray-3 text-xs sm:text-sm space-y-1">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

function Arrow({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center py-1" aria-hidden="true">
      <div className="w-px h-6 bg-gradient-to-b from-lime/70 to-lime/20 relative overflow-hidden">
        <span className="flow-dot" />
      </div>
      {label && <span className="text-[11px] uppercase tracking-widest text-gray-3 my-1">{label}</span>}
      <div className="w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent border-t-lime/60" />
    </div>
  );
}

function Diagram() {
  return (
    <figure className="my-8">
      <div className="mx-auto max-w-xl" role="img" aria-label="Architecture: WhatsApp messages go through a self-hosted WAHA bridge into Estiba, which ingests, transcribes, extracts and drafts for approval. Estiba pushes snapshots to Horizon and applies commands queued by Horizon. AI assistants work on Horizon through MCP. A person approves.">
        <Box title="WhatsApp" items={['Customers: text, photos, voice notes']} />
        <Arrow />
        <Box title="WAHA (self-hosted bridge)" items={['Receives and sends messages']} />
        <Arrow />
        <Box
          accent
          title="Estiba · Python, FastAPI, SQLite"
          items={['ingest → transcribe (local Whisper)', 'extract by rules, with citations', 'job engine → approval inbox']}
        />
        <Arrow label="snapshots ↓ · commands ↑" />
        <Box
          accent
          title="Horizon · serverless JS + Postgres (Neon)"
          items={['ledger · tasks · decision cards · MCP server']}
        />
        <Arrow label="MCP" />
        <Box title="AI assistants via MCP" items={['Propose and verify; every write tagged with its actor']} />
        <div className="mt-4 rounded-2xl border border-dashed border-white/30 p-4 text-center">
          <span className="text-white font-semibold">A person decides.</span>{' '}
          <span className="text-gray-3 text-sm">Approves messages, jobs and money movements.</span>
        </div>
      </div>
    </figure>
  );
}

function Attempt({ n, title, text, ok = false }: { n: string; title: string; text: string; ok?: boolean }) {
  return (
    <li className="relative pl-12">
      <span
        className={`absolute left-0 top-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
          ok ? 'bg-lime text-black' : 'bg-gray-1 border border-gray-2 text-gray-3'
        }`}
      >
        {n}
      </span>
      <div className={`font-semibold mb-1 ${ok ? 'text-lime' : 'text-white'}`}>{title}</div>
      <p className="text-gray-3 leading-relaxed">{text}</p>
    </li>
  );
}

const indice = [
  ['problem', 'The problem'],
  ['architecture', 'Architecture'],
  ['failure', 'A real failure'],
  ['status', 'Implemented vs. planned'],
  ['stack', 'Stack'],
];

/* ---------- página ---------- */

function CaseStudy() {
  const [progreso, setProgreso] = useState(0);
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgreso(max > 0 ? window.scrollY / max : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <div className="relative bg-black min-h-screen text-white">
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50" aria-hidden="true">
        <div className="h-full bg-lime origin-left shadow-glow" style={{ transform: `scaleX(${progreso})` }} />
      </div>

      <header className="max-w-3xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16">
        <a href="../../#proyectos" className="inline-flex items-center gap-2 text-sm text-gray-3 hover:text-lime transition-colors">
          <ArrowLeft className="w-4 h-4" /> Lucas Daniel Gomez
        </a>
        <p className="mt-10 text-xs uppercase tracking-[0.2em] text-lime/80">Case study · Estiba + Horizon · December 2026</p>
        <h1 className="mt-4 text-3xl sm:text-5xl font-bold leading-tight text-balance">
          Human-in-the-loop operations for a one-person business
        </h1>
        <p className="mt-6 text-lg text-gray-3 leading-relaxed">
          I didn&apos;t want a chatbot that negotiates on my behalf. I wanted a system that reads everything, organises it,
          proposes the next action with evidence, and lets me decide.
        </p>
      </header>

      <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:grid lg:grid-cols-[1fr] relative">
        <nav aria-label="Contents" className="hidden xl:block fixed top-28 left-[max(1rem,calc(50%-38rem))] w-48">
          <ul className="space-y-2 text-sm border-l border-gray-2 pl-4">
            {indice.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-gray-3 hover:text-lime transition-colors">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <main className="pb-24 text-[17px] leading-relaxed">
          <H2 id="problem">The problem</H2>
          <p className="text-gray-3">
            I run a small freight business near Mar del Plata, Argentina, alongside a teaching job. Almost all customers
            arrive through WhatsApp, many from Meta click-to-chat ads. Requests come as text, photos and voice notes, at any
            hour, while I&apos;m driving or loading.
          </p>
          <p className="text-gray-3 mt-4">Measured on my own conversations (October–November 2026):</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <Stat value="62 min" label="My median first reply, across 53 ad conversations." />
            <Stat value="25 s" label="Median time to a customer's second message: people write in bursts and expect an answer while they're still there." />
            <Stat value="37%" label="Of 191 customer conversations since September never said what they needed after the first click." />
          </div>
          <p className="text-gray-3 mt-6">
            The main cause of lost jobs was <span className="text-white">silence</span>, not explicit price rejection.
          </p>

          <H2 id="architecture">Architecture</H2>
          <Diagram />

          <h3 className="text-xl font-semibold text-white mt-10 mb-3">Estiba owns customers, conversations and freight jobs</h3>
          <ul className="space-y-3 text-gray-3">
            <li>
              <span className="text-white font-medium">Ports and adapters.</span> The core only knows <code className="text-lime/90">Protocol</code>{' '}
              interfaces (message source, transcriber, calendar…), each with a real and a test implementation. If the
              WhatsApp bridge or the speech model changes, only an adapter changes.
            </li>
            <li>
              <span className="text-white font-medium">Extraction by rules, not by an LLM.</span> Every extracted field
              (origin, destination, date, price) keeps a citation of the message it came from, so a wrong value can be traced
              and fixed.
            </li>
            <li>
              <span className="text-white font-medium">Approval inbox.</span> Messages to customers are drafted and wait for
              approval. The only automatic messages are a narrow, flag-controlled set (a first greeting, a &ldquo;busy right
              now&rdquo; reply), capped per conversation.
            </li>
          </ul>

          <h3 className="text-xl font-semibold text-white mt-10 mb-3">Horizon is the single place where I look and decide</h3>
          <ul className="space-y-3 text-gray-3">
            <li>
              <span className="text-white font-medium">Integration with clear ownership.</span> Estiba pushes snapshots;
              Horizon never edits freight data directly. It queues commands (<code className="text-lime/90">done</code>,{' '}
              <code className="text-lime/90">lost</code>, <code className="text-lime/90">reopen</code>), which Estiba applies
              on its next sync, so there is no dual write.
            </li>
            <li>
              <span className="text-white font-medium">An auditable ledger.</span> Money movements are never edited in place:
              a correction voids the old row and inserts a replacement linked to it, with a required reason.
            </li>
            <li>
              <span className="text-white font-medium">AI assistants as attributed actors.</span> Two assistants work through
              MCP with explicit roles: one implements and verifies, the other reviews strategy and UX. Every write is tagged
              with its actor, and they coordinate through an inbox. I make the decisions.
            </li>
            <li>
              <span className="text-white font-medium">A decision engine with versioned rules.</span> Cards propose actions
              with their reasons, and my feedback is stored to improve the rules.
            </li>
          </ul>

          <h3 className="text-xl font-semibold text-white mt-10 mb-3">Infrastructure</h3>
          <p className="text-gray-3">
            Everything runs on a home server provisioned with Ansible (CIS hardening, Tailscale, firewall, automatic
            updates), in Docker. Each deploy:
          </p>
          <ol className="mt-4 grid sm:grid-cols-5 gap-3 text-sm">
            {[
              'Checks a tree hash of the running code',
              'Backs up with the SQLite backup API and runs integrity_check',
              'Tags the previous image',
              'Keeps the previous source tree for one-command rollback',
              'Runs a health check',
            ].map((s, i) => (
              <li key={s} className="p-4 rounded-xl bg-gray-1 border border-gray-2/60 text-gray-3">
                <span className="block text-lime font-bold mb-1">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>

          <H2 id="failure">A real failure and the fix</H2>
          <p className="text-gray-3">
            The engine flagged a customer as <em className="text-white">today&apos;s job</em> after she had{' '}
            <span className="text-white">rejected the price</span> and then made a counter-offer. A false positive like
            that can make me block a day for nothing.
          </p>
          <ol className="mt-8 space-y-7">
            <Attempt
              n="1"
              title="“A customer wrote on the job date → it's live.”"
              text="It broke a real past case, because I was the one writing that day."
            />
            <Attempt
              n="2"
              title="“The last customer message is a rejection.”"
              text="Still wrong: her last message was the counter-offer."
            />
            <Attempt
              n="3"
              ok
              title="Shipped: a rejection that is not followed by an explicit acceptance."
              text="The job is shown as “pending reply: rejected the price”, and the date is not treated as booked."
            />
          </ol>
          <p className="text-gray-3 mt-8">
            Each attempt was checked against <span className="text-white">anonymised real conversations</span> turned into
            regression tests. The suite has about 1,400 tests. After the deploy, I re-evaluated production: 2 of 33 open
            jobs had a standing rejection, both correct.
          </p>
          <blockquote className="mt-8 border-l-2 border-lime pl-5 text-white text-lg">
            The source of truth is the conversation, not the derived state. Any status, agenda item or card must cite message
            evidence.
          </blockquote>

          <H2 id="status">What is implemented vs. planned</H2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl p-5 border border-lime/40 bg-lime/[0.04]">
              <div className="text-lime font-semibold mb-3">In production</div>
              <ul className="space-y-2 text-gray-3 text-sm">
                <li>WhatsApp ingest, local transcription, rule extraction with citations</li>
                <li>Job engine, approval inbox, narrow automations with caps</li>
                <li>Estiba → Horizon snapshots, Horizon → Estiba commands</li>
                <li>Auditable ledger, MCP access with actor attribution</li>
                <li>Hardened self-hosted infra, verified backups, rollback</li>
              </ul>
            </div>
            <div className="rounded-2xl p-5 border border-dashed border-gray-2">
              <div className="text-white font-semibold mb-3">Planned / in design</div>
              <ul className="space-y-2 text-gray-3 text-sm">
                <li>Evidence and price floors from Estiba shown on Horizon cards</li>
                <li>One shared decision state for voice and UI (idempotent answers)</li>
                <li>Recognising courtesy messages in voice notes</li>
                <li>Measured profit per hour per service, from real data</li>
                <li>An event layer with causality, shared across domains</li>
              </ul>
            </div>
          </div>

          <H2 id="stack">Stack</H2>
          <ul className="flex flex-wrap gap-2">
            {['Python', 'FastAPI', 'SQLite', 'faster-whisper', 'WAHA', 'JavaScript (serverless)', 'PostgreSQL (Neon)', 'MCP', 'Docker', 'Ansible', 'Tailscale', 'pytest'].map((t) => (
              <li key={t} className="text-sm px-3 py-1.5 rounded-full bg-gray-1 border border-gray-2 text-gray-3">
                {t}
              </li>
            ))}
          </ul>

          <section className="mt-20 p-6 sm:p-8 rounded-2xl bg-gray-1 border border-lime/30 shadow-glow">
            <h2 className="text-xl sm:text-2xl font-bold text-white">Working on a system where people and AI share decisions?</h2>
            <p className="text-gray-3 mt-3">
              I help teams turn ambitious AI ideas into reliable, human-centered software systems: architecture reviews, AI
              strategy and solution design, technical mentoring.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a
                href="https://wa.me/542236202061?text=Hi%20Lucas%2C%20I%20read%20your%20Estiba%20case%20study"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-lime text-black font-semibold hover:bg-lime/90 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Talk on WhatsApp
              </a>
              <a
                href="https://www.linkedin.com/in/lucasgomezcv/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-gray-2 text-white hover:border-lime/50 transition-colors"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a
                href="https://github.com/resourceldg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-gray-2 text-white hover:border-lime/50 transition-colors"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CaseStudy />
  </StrictMode>
);
