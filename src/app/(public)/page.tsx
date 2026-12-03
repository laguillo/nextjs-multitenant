import Link from 'next/link';
import { GithubIcon } from '@/components/shared/icons';

const DEPLOY_URL =
  'https://railway.com/deploy/IYCWZw?referralCode=HKQvZr&utm_medium=integration&utm_source=template&utm_campaign=generic';
const REPO_URL =
  'https://github.com/laguillo/nextjs-better-auth-prisma-template';

const STACK = [
  { name: 'Next.js 16', color: '#ffffff' },
  { name: 'React 19', color: '#61dafb' },
  { name: 'Better Auth', color: '#a78bfa' },
  { name: 'Prisma 7', color: '#2dd4bf' },
  { name: 'PostgreSQL', color: '#60a5fa' },
  { name: 'Tailwind v4', color: '#22d3ee' },
  { name: 'shadcn/ui', color: '#f5f3ff' },
  { name: 'Resend', color: '#fb7185' }
];

const FEATURES = [
  {
    n: '01',
    title: 'Tenant isolation',
    body: 'Every organization lives at its own route with separate data and access checks.',
    bg: '#1a1236',
    badge: '#7c3aed'
  },
  {
    n: '02',
    title: 'Invitations',
    body: 'Invite members by email. Token, delivery and membership are handled end to end.',
    bg: '#2a1230',
    badge: '#ec4899'
  },
  {
    n: '03',
    title: 'Roles and permissions',
    body: 'Owner and member out of the box. Add your own roles in one config file.',
    bg: '#2b1d0c',
    badge: '#f59e0b'
  },
  {
    n: '04',
    title: 'Email flows',
    body: 'Verification, password reset and invitations, sent with Resend and React Email.',
    bg: '#0d2620',
    badge: '#10b981'
  },
  {
    n: '05',
    title: 'Typed end to end',
    body: 'Zod validates every server action. Prisma types the database layer.',
    bg: '#0c2230',
    badge: '#06b6d4'
  },
  {
    n: '06',
    title: 'One-click deploy',
    body: 'Railway provisions the app and PostgreSQL. Add your secrets and go live.',
    bg: '#1d1433',
    badge: '#a855f7'
  }
];

const STEPS = [
  {
    n: '1',
    title: 'Deploy to Railway',
    body: 'Pick the template and connect your GitHub repo. The database comes with it.',
    from: '#8b5cf6',
    to: '#6d28d9'
  },
  {
    n: '2',
    title: 'Add your secrets',
    body: 'Set Better Auth, Resend and Google OAuth keys in the environment panel.',
    from: '#ec4899',
    to: '#be185d'
  },
  {
    n: '3',
    title: 'Ship it',
    body: 'Run the Prisma migrations. Your first organization is ready in minutes.',
    from: '#f59e0b',
    to: '#ea580c'
  }
];

const FAQ = [
  {
    q: 'How does multi-tenancy work?',
    a: 'Each organization gets its own route at /tenant/[slug]. Membership is checked in the layout, so a tenant cannot read another tenant’s data even with a valid session.'
  },
  {
    q: 'Can I customize roles?',
    a: 'Yes. Owner and member ship by default. Add roles and permissions in src/lib/auth-permissions.ts without touching the schema.'
  },
  {
    q: 'Is it free for commercial use?',
    a: 'Yes. It is MIT licensed. Clone it, deploy it and build your product.'
  }
];

const primaryButton =
  'inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-pink-500 font-semibold text-white shadow-[0_10px_30px_-8px_rgba(236,72,153,0.55)] transition hover:brightness-110';
const ghostButton =
  'inline-flex items-center justify-center gap-2 rounded-full border border-[#3b3660] bg-white/[0.03] font-semibold text-[#f5f3ff] transition hover:bg-white/[0.08]';

export default function Home() {
  return (
    <div className='dark bg-background text-foreground min-h-screen font-sans antialiased'>
      {/* ── Nav ── */}
      <header className='sticky top-0 z-50 border-b border-[#1f1c3a] bg-[#0b0a1a]/80 backdrop-blur-md'>
        <div className='mx-auto flex h-17 max-w-290 items-center justify-between px-7'>
          <Link
            href='/'
            className='flex items-center gap-2.5 font-semibold tracking-tight'
          >
            <span className='grid size-7.5 place-items-center rounded-[9px] bg-gradient-to-br from-violet-500 via-pink-500 to-amber-400 text-sm text-white'>
              ▸
            </span>
            Multi-Tenant Starter
          </Link>
          <nav className='hidden gap-7 text-sm font-medium text-[#c4c0dd] md:flex'>
            <a href='#features' className='hover:text-white'>
              Features
            </a>
            <a href='#deploy' className='hover:text-white'>
              Deploy
            </a>
            <a href='#stack' className='hover:text-white'>
              Stack
            </a>
            <a href='#faq' className='hover:text-white'>
              FAQ
            </a>
          </nav>
          <div className='flex items-center gap-4'>
            <Link
              href='/login'
              className='text-sm text-[#c4c0dd] hover:text-white'
            >
              Sign in
            </Link>
            <a
              href={DEPLOY_URL}
              target='_blank'
              rel='noopener noreferrer'
              className={`${primaryButton} h-10 px-4.5 text-sm`}
            >
              Deploy on Railway
            </a>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className='relative overflow-hidden px-7 pt-26 pb-20 text-center'>
        <div className='pointer-events-none absolute top-[-260px] left-1/2 size-190 -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.45),transparent)]' />
        <div className='relative mx-auto max-w-290'>
          <span className='inline-flex h-8.5 items-center gap-2 rounded-full border border-violet-900 bg-[#1a1236] px-3.5 text-sm font-semibold text-[#ddd6fe]'>
            <span className='size-2.25 rounded-full bg-emerald-400' />
            Production-ready · Open source
          </span>
          <h1 className='mt-6.5 text-[clamp(3rem,8vw,5.1rem)] leading-[0.98] font-bold tracking-[-0.04em]'>
            Multi-tenant SaaS,
            <br />
            <span className='bg-gradient-to-r from-violet-300 via-pink-400 to-amber-300 bg-clip-text text-transparent'>
              shipped in minutes.
            </span>
          </h1>
          <p className='mx-auto mt-6 max-w-155 text-[1.2rem] leading-relaxed text-[#b9b4d6]'>
            Organizations, invitations, roles and email flows are already wired
            up with Better Auth, Prisma and shadcn/ui. Clone it, deploy it,
            start selling.
          </p>
          <div className='mt-9 flex flex-wrap justify-center gap-3.5'>
            <a
              href={DEPLOY_URL}
              target='_blank'
              rel='noopener noreferrer'
              className={`${primaryButton} h-13.5 px-7.5 text-base`}
            >
              Deploy on Railway
            </a>
            <a
              href={REPO_URL}
              target='_blank'
              rel='noopener noreferrer'
              className={`${ghostButton} h-13.5 px-7 text-base`}
            >
              <GithubIcon />
              View on GitHub
            </a>
          </div>

          {/* Tenant cards */}
          <div className='mx-auto mt-18 grid max-w-245 grid-cols-1 gap-4.5 text-left md:grid-cols-3'>
            <div className='rounded-3xl bg-gradient-to-br from-violet-600 to-violet-900 p-7'>
              <div className='text-xs font-bold tracking-widest uppercase opacity-80'>
                /tenant/acme
              </div>
              <div className='mt-4.5 text-3xl font-bold tracking-tight'>
                Acme Corp
              </div>
              <div className='mt-1.5 text-sm opacity-85'>
                12 members · 3 pending
              </div>
              <div className='mt-5.5 flex'>
                <span className='size-7.5 rounded-full border-2 border-violet-900 bg-amber-400' />
                <span className='-ml-2 size-7.5 rounded-full border-2 border-violet-900 bg-emerald-400' />
                <span className='-ml-2 size-7.5 rounded-full border-2 border-violet-900 bg-pink-400' />
              </div>
            </div>
            <div className='rounded-3xl bg-gradient-to-br from-pink-600 to-rose-900 p-7'>
              <div className='text-xs font-bold tracking-widest uppercase opacity-80'>
                /tenant/globex
              </div>
              <div className='mt-4.5 text-3xl font-bold tracking-tight'>
                Globex
              </div>
              <div className='mt-1.5 text-sm opacity-85'>
                5 members · 1 pending
              </div>
              <div className='mt-5.5 flex'>
                <span className='size-7.5 rounded-full border-2 border-rose-900 bg-cyan-400' />
                <span className='-ml-2 size-7.5 rounded-full border-2 border-rose-900 bg-violet-400' />
              </div>
            </div>
            <div className='rounded-3xl bg-gradient-to-br from-amber-500 to-orange-600 p-7 text-white'>
              <div className='text-xs font-bold tracking-widest uppercase opacity-90'>
                /tenant/initech
              </div>
              <div className='mt-4.5 text-3xl font-bold tracking-tight'>
                Initech
              </div>
              <div className='mt-1.5 text-sm opacity-90'>Owner · 8 members</div>
              <div className='mt-5.5 flex'>
                <span className='size-7.5 rounded-full border-2 border-orange-600 bg-white' />
                <span className='-ml-2 size-7.5 rounded-full border-2 border-orange-600 bg-indigo-950' />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stack ── */}
      <section id='stack' className='border-y border-[#1f1c3a] px-7 py-7'>
        <div className='mx-auto flex max-w-290 flex-wrap justify-center gap-3'>
          {STACK.map((s) => (
            <span
              key={s.name}
              className='inline-flex h-8.5 items-center gap-2 rounded-full border border-[#2e2a4f] bg-[#15132b] px-3.5 text-sm font-semibold text-[#ddd6fe]'
            >
              <span
                className='size-2.25 rounded-full'
                style={{ background: s.color }}
              />
              {s.name}
            </span>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section id='features' className='mx-auto max-w-290 px-7 py-28'>
        <span className='text-xs font-bold tracking-[0.14em] text-[#c4b5fd] uppercase'>
          Features
        </span>
        <h2 className='mt-3.5 max-w-180 text-[clamp(2.2rem,4.5vw,3.25rem)] leading-[1.05] font-bold tracking-[-0.03em]'>
          Everything multi-tenant,{' '}
          <span className='bg-gradient-to-r from-violet-300 to-amber-300 bg-clip-text text-transparent'>
            already done.
          </span>
        </h2>
        <div className='mt-14 grid grid-cols-1 gap-4.5 md:grid-cols-3'>
          {FEATURES.map((f) => (
            <div
              key={f.n}
              className='rounded-3xl border border-white/8 p-7'
              style={{ background: f.bg }}
            >
              <div
                className='grid size-12 place-items-center rounded-[14px] text-sm font-bold text-white'
                style={{ background: f.badge }}
              >
                {f.n}
              </div>
              <h3 className='mt-5.5 text-[1.375rem] font-bold tracking-tight'>
                {f.title}
              </h3>
              <p className='mt-2.5 leading-relaxed text-[#b9b4d6]'>{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Deploy ── */}
      <section id='deploy' className='mx-auto max-w-290 px-7 pb-28'>
        <span className='text-xs font-bold tracking-[0.14em] text-[#c4b5fd] uppercase'>
          Deploy
        </span>
        <h2 className='mt-3.5 text-[clamp(2.2rem,4.5vw,3.25rem)] leading-[1.05] font-bold tracking-[-0.03em]'>
          Three steps.{' '}
          <span className='bg-gradient-to-r from-violet-300 to-amber-300 bg-clip-text text-transparent'>
            Then you&apos;re live.
          </span>
        </h2>
        <div className='mt-12 grid grid-cols-1 gap-10 md:grid-cols-3'>
          {STEPS.map((s) => (
            <div key={s.n}>
              <div
                className='grid size-14 place-items-center rounded-full text-lg font-bold text-white'
                style={{
                  background: `linear-gradient(135deg, ${s.from}, ${s.to})`
                }}
              >
                {s.n}
              </div>
              <h3 className='mt-4.5 text-[1.375rem] font-bold tracking-tight'>
                {s.title}
              </h3>
              <p className='mt-2.5 leading-relaxed text-[#b9b4d6]'>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Testimonial ── */}
      <section className='mx-auto max-w-290 px-7 pb-28'>
        <figure className='mx-auto max-w-215 rounded-3xl bg-gradient-to-br from-indigo-950 to-purple-950 p-13'>
          <blockquote className='text-[1.75rem] leading-snug font-semibold tracking-tight'>
            &ldquo;Multi-tenancy from scratch used to cost me a week. This had
            org routing, invitations and RBAC working in an afternoon.&rdquo;
          </blockquote>
          <figcaption className='mt-5.5 text-sm text-[#d8b4fe]'>
            Indie developer, template user
          </figcaption>
        </figure>
      </section>

      {/* ── FAQ ── */}
      <section id='faq' className='mx-auto max-w-205 px-7 pb-28'>
        <span className='text-xs font-bold tracking-[0.14em] text-[#c4b5fd] uppercase'>
          FAQ
        </span>
        <h2 className='mt-3.5 text-[2.5rem] font-bold tracking-[-0.03em]'>
          Questions, answered.
        </h2>
        <div className='mt-7 border-t border-[#2e2a4f]'>
          {FAQ.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className='group border-b border-[#2e2a4f] py-5.5'
            >
              <summary className='flex cursor-pointer list-none items-center justify-between text-lg font-semibold [&::-webkit-details-marker]:hidden'>
                {item.q}
                <span className='text-2xl text-[#c4b5fd] transition-transform group-open:rotate-45'>
                  +
                </span>
              </summary>
              <p className='mt-3.5 leading-relaxed text-[#b9b4d6]'>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className='px-7 pb-24'>
        <div className='mx-auto max-w-290 rounded-4xl bg-gradient-to-br from-violet-600 via-pink-500 to-amber-500 px-10 py-20 text-center'>
          <h2 className='text-[clamp(2.5rem,5vw,3.6rem)] leading-none font-bold tracking-[-0.03em] text-white'>
            Start your SaaS today.
          </h2>
          <p className='mx-auto mt-4.5 max-w-130 text-lg text-white/90'>
            Skip the groundwork. Spend your time on the product customers pay
            for.
          </p>
          <div className='mt-8.5 flex flex-wrap justify-center gap-3.5'>
            <a
              href={DEPLOY_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex h-13.5 items-center justify-center rounded-full bg-[#0b0a1a] px-7.5 text-base font-semibold text-white transition hover:bg-[#1a1236]'
            >
              Deploy on Railway
            </a>
            <a
              href={REPO_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex h-13.5 items-center justify-center gap-2 rounded-full border border-white/40 bg-white/15 px-7 text-base font-semibold text-white transition hover:bg-white/25'
            >
              <GithubIcon />
              View on GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className='border-t border-[#1f1c3a] px-7 py-7'>
        <div className='mx-auto flex max-w-290 flex-wrap justify-between gap-3 text-sm text-[#8d88ad]'>
          <span>© 2026 Multi-Tenant Starter · MIT Licensed</span>
          <span className='flex gap-5.5'>
            <a
              href={REPO_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='hover:text-white'
            >
              GitHub
            </a>
            <Link href='/login' className='hover:text-white'>
              Sign in
            </Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
