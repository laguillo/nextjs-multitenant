import { isAuthenticated } from '@/server/users';
import { LoginForm } from './login-form';
import { redirect } from 'next/navigation';
import { Metadata } from 'next';
import { Suspense } from 'react';
import { safeRedirect } from '@/schemas/common';

export const metadata: Metadata = {
  title: 'Log in'
};

export default async function LoginPage({ searchParams }: PageProps<'/login'>) {
  const session = await isAuthenticated();

  if (session) {
    const { callbackURL } = await searchParams;
    redirect(safeRedirect(callbackURL) ?? '/');
  }

  return (
    <div className='grid min-h-svh w-full lg:grid-cols-[1.05fr_1fr]'>
      <aside className='relative hidden overflow-hidden bg-linear-to-br from-violet-600 via-pink-500 to-amber-400 p-14 text-white lg:flex lg:flex-col lg:justify-between'>
        <div className='flex items-center gap-2.5 text-[17px] font-bold tracking-tight'>
          <span className='grid size-7.5 place-items-center rounded-[9px] bg-white/20'>
            ▸
          </span>
          Multi-Tenant Starter
        </div>
        <div>
          <h1 className='text-[66px] leading-none font-bold tracking-[-0.04em]'>
            Welcome back.
          </h1>
          <p className='mt-5.5 max-w-115 text-lg leading-relaxed text-white/90'>
            Pick up where you left off. Your organizations, members and projects
            are waiting.
          </p>
        </div>
        <div className='grid gap-3'>
          <div className='rounded-2xl bg-black/25 px-4.5 py-4 text-[15px]'>
            ✓&nbsp; Isolated space for every organization
          </div>
          <div className='rounded-2xl bg-black/25 px-4.5 py-4 text-[15px]'>
            ✓&nbsp; Role-based access, owner and member
          </div>
        </div>
      </aside>

      <main className='flex items-center justify-center p-6 md:p-10'>
        <div className='w-full max-w-sm'>
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
