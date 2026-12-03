'use server';

import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { firstZodMessage } from '@/schemas/common';
import {
  forgotPasswordInputSchema,
  resetPasswordInputSchema
} from '@/schemas/auth';

export async function forgotPassword(data: { email: string }) {
  const parsed = forgotPasswordInputSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: firstZodMessage(parsed.error) };
  }

  try {
    const result = await auth.api.requestPasswordReset({
      body: {
        email: parsed.data.email,
        redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/reset-password`
      }
    });
    return { success: true, data: result };
  } catch (error) {
    console.error('Forgot password failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Forgot password failed'
    };
  }
}

export async function resetPassword(data: {
  password: string;
  token?: string;
}) {
  const parsed = resetPasswordInputSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: firstZodMessage(parsed.error) };
  }

  try {
    const result = await auth.api.resetPassword({
      body: {
        newPassword: parsed.data.password,
        token: parsed.data.token
      }
    });
    return { success: true, data: result };
  } catch (error) {
    console.error('Reset password failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Reset password failed'
    };
  }
}

export async function isAuthenticated() {
  return await auth.api.getSession({
    headers: await headers()
  });
}
