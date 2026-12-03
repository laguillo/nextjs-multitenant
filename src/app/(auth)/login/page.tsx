import { isAuthenticated } from '@/server/users';
import { LoginForm } from './login-form';
import { redirect } from 'next/navigation';
import { Metadata } from 'next';
import { Suspense } from 'react';
import { safeRedirect } from '@/schemas/common';

export const metadata: Metadata = {
  title: 'Login'
};

export default async function LoginPage({ searchParams }: PageProps<'/login'>) {
  const session = await isAuthenticated();

  if (session) {
    const { callbackURL } = await searchParams;
    redirect(safeRedirect(callbackURL) ?? '/');
  }

  return (
    <div className='flex min-h-svh w-full items-center justify-center p-6 md:p-10'>
      <div className='w-full max-w-sm'>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
