import Image from 'next/image';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/nav';
import { LandingFAQ } from '@/components/landing/faq';
import { CheckIcon, ShieldCheckIcon, StarIcon } from 'lucide-react';
import { GithubIcon } from '@/components/shared/icons';

const DEPLOY_URL =
  'https://railway.com/deploy/IYCWZw?referralCode=HKQvZr&utm_medium=integration&utm_source=template&utm_campaign=generic';
const REPO_URL =
  'https://github.com/laguillo/nextjs-better-auth-prisma-template';

const STACK = [
  'Next.js',
  'React 19',
  'Better Auth',
  'Prisma',
  'PostgreSQL',
  'Tailwind CSS',
  'shadcn/ui',
  'Resend'
];

const FEATURES = [
  {
    title: 'Tenant isolation',
    body: (
      <>
        Each organization lives at{' '}
        <code className='font-mono'>/tenant/[slug]</code> or on its own
        subdomain, with separate data and access.
      </>
    ),
    icon: (
      <span aria-hidden className='text-lg'>
        ▦
      </span>
    )
  },
  {
    title: 'Auth & invitations',
    body: 'Sign-up, login, password recovery, and transactional emails with Resend, ready to use.',
    icon: (
      <span aria-hidden className='text-lg'>
        ✉
      </span>
    )
  },
  {
    title: 'Roles & permissions',
    body: 'Owner and member roles with access control defined in Better Auth. Server actions validate every input with Zod.',
    icon: <ShieldCheckIcon className='size-5' />
  }
];

const STEPS = [
  {
    n: '01',
    title: 'Clone the template',
    body: 'Download it from Tailway and open it in your editor with Bun.'
  },
  {
    n: '02',
    title: 'Configure your environment',
    body: 'Completa las variables de .env: base de datos, Better Auth y Resend.'
  },
  {
    n: '03',
    title: 'Despliega',
    body: 'Run the Prisma migrations and publish. Your first organization is ready in minutes.'
  }
];

export default function Home() {
  return (
    <div className='bg-background text-foreground min-h-screen'>
      <LandingNav />

      {/* ── Hero ── */}
      <section className='relative overflow-hidden px-6 pt-24 pb-18 text-center'>
        <div className='mx-auto max-w-4xl'>
          <span className='border-border bg-muted/50 text-muted-foreground inline-flex h-6.5 items-center gap-2 rounded-full border px-3 text-xs font-medium'>
            <span className='size-2 rounded-full bg-green-500' />
            Production-ready · Open source
          </span>

          <h1 className='mt-6 text-[clamp(2.6rem,6.4vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance'>
            Multi-tenant SaaS in Next.js,
            <br />
            <span className='text-muted-foreground'>ready to ship.</span>
          </h1>

          <p className='text-muted-foreground mx-auto mt-6 max-w-xl text-[1.075rem] leading-relaxed text-pretty'>
            A starter template with multi-tenancy built in: each organization
            gets its own isolated space, member invitations, and roles. All
            wired up with Better&nbsp;Auth, Prisma, and shadcn/ui.
          </p>

          <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
            <a href={DEPLOY_URL} target='_blank' rel='noopener noreferrer'>
              <Image
                src='https://railway.com/button.svg'
                alt='Deploy on Railway'
                width={183}
                height={40}
              />
            </a>
            <a
              href={REPO_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='border-border bg-background hover:bg-muted inline-flex h-11 items-center gap-2 rounded-lg border px-6 text-[0.95rem] font-medium transition-colors'
            >
              <GithubIcon />
              View on GitHub
            </a>
          </div>

          <p className='text-muted-foreground mt-5 font-mono text-xs tracking-wide'>
            Next.js 16 · Better Auth · Prisma 7 · Tailwind v4
          </p>

          {/* Vista previa del panel */}
          <div className='border-border bg-card mx-auto mt-14 max-w-4xl overflow-hidden rounded-2xl border text-left shadow-xl'>
            <div className='border-border bg-muted/40 flex h-10 items-center gap-2 border-b px-4'>
              <span className='border-border size-3 rounded-full border' />
              <span className='border-border size-3 rounded-full border' />
              <span className='border-border size-3 rounded-full border' />
              <span className='text-muted-foreground mx-auto font-mono text-xs'>
                acme.yourapp.dev/dashboard
              </span>
            </div>
            <div className='grid grid-cols-[200px_1fr] max-sm:grid-cols-1'>
              <aside className='border-border bg-muted/25 hidden flex-col gap-1.5 border-r p-4 text-sm sm:flex'>
                <b className='mb-2 font-semibold'>Acme Corp.</b>
                <span className='bg-background rounded-lg px-2.5 py-1.5 font-semibold shadow-sm'>
                  Panel
                </span>
                <span className='text-muted-foreground px-2.5 py-1.5'>
                  Miembros
                </span>
                <span className='text-muted-foreground px-2.5 py-1.5'>
                  Ajustes
                </span>
              </aside>
              <main className='p-5'>
                <h3 className='mb-4 text-base font-semibold'>Members</h3>
                <div className='mb-4 grid grid-cols-3 gap-3 max-sm:grid-cols-2'>
                  {[
                    { label: 'Members', value: '12' },
                    { label: 'Pending', value: '3' },
                    { label: 'Tenants', value: '47' }
                  ].map((s) => (
                    <div
                      key={s.label}
                      className='border-border bg-background rounded-xl border p-3.5'
                    >
                      <div className='text-muted-foreground text-[0.7rem] tracking-wider uppercase'>
                        {s.label}
                      </div>
                      <div className='mt-1 text-xl font-bold'>{s.value}</div>
                    </div>
                  ))}
                </div>
                <div className='border-border overflow-hidden rounded-xl border text-sm'>
                  {[
                    { name: 'Alex Chen', role: 'Owner', status: 'Active' },
                    { name: 'Sarah Jenkins', role: 'Member', status: 'Active' },
                    { name: 'Marco Rossi', role: 'Member', status: 'Pending' }
                  ].map((u, i) => (
                    <div
                      key={u.name}
                      className={`grid grid-cols-[1fr_100px_90px] px-4 py-3 ${i > 0 ? 'border-border border-t' : ''}`}
                    >
                      <span>{u.name}</span>
                      <span>{u.role}</span>
                      <span
                        className={
                          u.status === 'Active'
                            ? 'text-green-600'
                            : 'text-muted-foreground'
                        }
                      >
                        {u.status}
                      </span>
                    </div>
                  ))}
                </div>
              </main>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stack ── */}
      <section
        id='stack'
        className='border-border bg-background border-y py-10'
      >
        <div className='mx-auto flex max-w-280 flex-wrap items-center justify-center gap-x-9 gap-y-4 px-6'>
          {STACK.map((s) => (
            <span
              key={s}
              className='text-muted-foreground text-[0.95rem] font-semibold'
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section id='features' className='mx-auto max-w-280 px-6 py-26'>
        <p className='text-muted-foreground font-mono text-xs tracking-[0.12em] uppercase'>
          Features
        </p>
        <h2 className='mt-3 max-w-2xl text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold tracking-[-0.035em] text-balance'>
          Multi-tenancy done right, from day one.
        </h2>
        <p className='text-muted-foreground mt-4 max-w-xl text-[1.02rem] text-pretty'>
          Stop rebuilding organization management from scratch. Tenant routing,
          invitation flows, and per-organization roles are already wired up.
        </p>
        <div className='mt-14 grid grid-cols-1 gap-5 md:grid-cols-3'>
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className='border-border bg-card rounded-2xl border p-7'
            >
              <div className='bg-muted grid size-10 place-items-center rounded-xl'>
                {f.icon}
              </div>
              <h3 className='mt-5 mb-2 text-lg font-semibold'>{f.title}</h3>
              <p className='text-muted-foreground text-[0.95rem] leading-relaxed'>
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section id='deploy' className='border-border bg-card border-y'>
        <div className='mx-auto max-w-280 px-6 py-26'>
          <p className='text-muted-foreground font-mono text-xs tracking-[0.12em] uppercase'>
            How it works
          </p>
          <h2 className='mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold tracking-[-0.035em] text-balance'>
            From clone to production in three steps.
          </h2>
          <div className='mt-14 grid grid-cols-1 gap-10 md:grid-cols-3'>
            {STEPS.map((s) => (
              <div key={s.n}>
                <div className='text-muted-foreground font-mono text-sm'>
                  {s.n}
                </div>
                <h3 className='mt-2.5 mb-2 text-xl font-semibold'>{s.title}</h3>
                <p className='text-muted-foreground leading-relaxed'>
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonio ── */}
      <section className='mx-auto max-w-280 px-6 py-26'>
        <figure className='border-border bg-card mx-auto max-w-3xl rounded-2xl border p-10'>
          <div className='text-muted-foreground mb-5 flex gap-1' aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className='size-4 fill-current' />
            ))}
          </div>
          <blockquote className='text-[1.25rem] leading-relaxed tracking-[-0.01em]'>
            &quot;Setting up multi-tenancy from scratch used to cost me a week.
            With this template, org routing, invitations, and RBAC were working
            in an afternoon. The code quality is genuinely top notch.&quot;
          </blockquote>
          <figcaption className='text-muted-foreground mt-5 flex items-center gap-2 text-sm'>
            <CheckIcon className='size-4' aria-hidden />
            Indie developer, template user
          </figcaption>
        </figure>
      </section>

      {/* ── FAQ ── */}
      <section id='faq' className='mx-auto max-w-280 px-6 pb-26'>
        <LandingFAQ />
      </section>

      {/* ── CTA final ── */}
      <section className='px-6 pb-24'>
        <div className='bg-primary text-primary-foreground mx-auto max-w-280 rounded-3xl px-8 py-16 text-center'>
          <h2 className='text-[clamp(1.8rem,3.6vw,2.5rem)] font-semibold tracking-[-0.035em]'>
            Start your multi-tenant SaaS today.
          </h2>
          <p className='mx-auto mt-4 max-w-lg text-[1.02rem] opacity-70'>
            Skip weeks of groundwork and spend your time on your product.
          </p>
          <div className='mt-8 flex flex-wrap justify-center gap-3'>
            <a
              href={DEPLOY_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='bg-background text-foreground inline-flex h-12 items-center rounded-lg px-6 font-semibold transition-opacity hover:opacity-90'
            >
              Get the template
            </a>
            <a
              href={REPO_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='border-primary-foreground/30 hover:bg-primary-foreground/10 inline-flex h-12 items-center gap-2 rounded-lg border px-6 font-medium transition-colors'
            >
              <GithubIcon />
              View on GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className='border-border border-t'>
        <div className='text-muted-foreground mx-auto flex max-w-280 flex-wrap items-center justify-between gap-3 px-6 py-7 text-sm'>
          <span>© 2026 Multi-Tenant Starter. MIT Licensed.</span>
          <span className='flex gap-5'>
            <a
              href={REPO_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='hover:text-foreground'
            >
              GitHub
            </a>
            <Link href='/login' className='hover:text-foreground'>
              Sign in
            </Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
