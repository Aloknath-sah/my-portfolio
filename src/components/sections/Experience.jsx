import { RevealOnScroll } from '../RevealOnScroll';

const roles = [
  {
    company: 'Affine',
    location: 'Bangalore, India',
    role: 'Senior Software Engineer (Full-Stack)',
    dates: 'Jul 2025 — Present',
    current: true,
    summary: 'Led product development across React/TypeScript interfaces, Python backend pipelines, and Azure infrastructure.',
    wins: [
      'Architected Azure Service Bus workers and Web PubSub progress tracking to run long-running report jobs asynchronously without blocking requests.',
      'Engineered dual sync/async Redis caching with targeted invalidation alongside Cosmos DB persistence, Blob storage, and Key Vault secret loading.',
      'Built multi-format DOCX/XLSX export, verdict-resolution, and ingestion/validation pipelines—pairing selective LLM workflows with deterministic checks to cut prep from ~2 days to ~15 minutes.',
      'Owned API routing, JWT auth, OpenAPI contract governance, mentorship for 2 engineers, and a virtualized 100+ page React workspace with IndexedDB caching.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Redis', 'Azure Service Bus', 'Cosmos DB'],
  },
  {
    company: 'Sparkviz Technologies',
    location: 'Bangalore, India',
    role: 'Senior Software Engineer (Full-Stack — React / FastAPI)',
    dates: 'Jun 2023 — Jul 2025',
    summary: 'Owned end-to-end delivery of a multi-step clinical assessment and risk analytics platform across FastAPI APIs and micro-frontends.',
    wins: [
      'Designed micro-frontend boundaries with Webpack Module Federation and a TypeScript monorepo using shared design-system packages and versioned contracts.',
      'Engineered persistent form hydration with IndexedDB and normalized state so clinicians can resume deep assessments across reloads.',
      'Built FastAPI endpoints with Pydantic v2 validation, dependency-injected RBAC, idempotent autosave, and optimistic concurrency checks.',
      'Reduced page load times by 30% via code splitting and render tuning while enforcing WCAG AA accessibility, focus traps, and LLD patterns.',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'Module Federation', 'IndexedDB', 'WCAG AA'],
  },
  {
    company: 'AJIO · Reliance Retail',
    location: 'Bangalore, India',
    role: 'SDE 1 · React Developer',
    dates: 'Jul 2021 — May 2023',
    summary: 'Improved customer-facing commerce flows with reusable UI patterns, product ratings and behavior analytics.',
    wins: [
      'Delivered order-page UI enhancements associated with an 18% reduction in drop-offs.',
      'Built product-rating and gamification flows associated with a further 6% drop-off reduction.',
      'Standardized Material UI theme configuration and reusable styling patterns across application modules.',
      'Improved Google Analytics instrumentation and contributed to A/B tests supporting data-informed product decisions.',
    ],
    stack: ['React', 'JavaScript', 'Material UI', 'Analytics', 'A/B testing'],
  },
];

export const Experience = () => (
  <section id="experience" className="section-space scroll-mt-24 border-y border-white/[0.06] bg-white/[0.015]">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <RevealOnScroll>
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">Professional journey</p>
            <h2 className="section-title">Work shaped by <span className="text-gradient">impact.</span></h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400 sm:text-base">
            I care about more than shipping UI: I align API contracts, caching, queue resilience, and rendering speed so products hold up in production.
          </p>
        </div>
      </RevealOnScroll>

      <div className="mt-10 space-y-5">
        {roles.map((role, index) => (
          <RevealOnScroll key={role.company} delay={index * 60}>
            <article className="experience-card grid gap-5 rounded-2xl border border-white/[0.08] bg-[#0a0e17]/80 p-5 sm:p-7 lg:grid-cols-[220px_1fr] lg:gap-9">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-cyan-200">0{index + 1}</span>
                  {role.current && <span className="rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-200">Current</span>}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">{role.company}</h3>
                <p className="mt-1 text-sm text-slate-400">{role.role}</p>
                <p className="mt-3 font-mono text-xs text-slate-500">{role.dates}</p>
                <p className="mt-1 text-xs text-slate-600">{role.location}</p>
              </div>
              <div>
                <p className="text-sm leading-7 text-slate-300">{role.summary}</p>
                <ul className="mt-4 space-y-3">
                  {role.wins.map((win) => (
                    <li key={win} className="flex gap-3 text-sm leading-6 text-slate-400">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-200/80" />
                      <span>{win}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">{role.stack.map((tech) => <span key={tech} className="rounded-md bg-white/[0.04] px-2.5 py-1.5 text-[10px] font-medium text-slate-400">{tech}</span>)}</div>
              </div>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  </section>
);