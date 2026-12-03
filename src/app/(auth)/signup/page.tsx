import { SignupForm } from './signup-form';
import { redirect } from 'next/navigation';
import { Metadata } from 'next';
import { isAuthenticated } from '@/server/users';

export const metadata: Metadata = {
  title: 'Sign up'
};

export default async function SignUpPage() {
  const session = await isAuthenticated();

  if (session) {
    redirect('/');
  }

  return (
    <div className='grid min-h-svh w-full lg:grid-cols-[1fr_1.05fr]'>
      <main className='flex items-center justify-center p-6 md:p-10'>
        <div className='w-full max-w-sm'>
          <SignupForm />
        </div>
      </main>

      <aside className='relative hidden overflow-hidden bg-linear-to-br from-sky-500 via-indigo-500 to-purple-600 p-14 text-white lg:flex lg:flex-col lg:justify-between'>
        <div className='text-[15px] font-bold tracking-[0.12em] uppercase'>
          Start free · Open source
        </div>
        <div>
          <h1 className='text-[60px] leading-[1.02] font-bold tracking-[-0.03em]'>
            Your first organization is{' '}
            <span className='text-amber-200'>five minutes away.</span>
          </h1>
          <p className='mt-5.5 max-w-120 text-lg leading-relaxed text-white/90'>
            Create an account, name your organization and invite your team.
            Routing, roles and emails are ready.
          </p>
        </div>
        <div className='grid gap-3.5'>
          {[
            {
              n: '1',
              t: 'Create your account',
              d: 'Email or Google',
              c: 'bg-amber-200 text-amber-950'
            },
            {
              n: '2',
              t: 'Name your organization',
              d: 'Gets its own /tenant/[slug] route',
              c: 'bg-pink-200 text-purple-950'
            },
            {
              n: '3',
              t: 'Invite your team',
              d: 'Owners and members, by email',
              c: 'bg-emerald-200 text-emerald-950'
            }
          ].map((s) => (
            <div
              key={s.n}
              className='flex items-center gap-3.5 rounded-[18px] bg-black/25 px-5 py-4.5'
            >
              <span
                className={`grid size-10 place-items-center rounded-xl font-bold ${s.c}`}
              >
                {s.n}
              </span>
              <div>
                <b className='text-base'>{s.t}</b>
                <div className='text-sm opacity-85'>{s.d}</div>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
