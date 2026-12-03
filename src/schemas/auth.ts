import { z } from 'zod';
import { emailSchema, nameSchema, passwordSchema } from './common';

// Form schemas (used with react-hook-form + zodResolver).

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required.'),
  rememberMe: z.boolean().optional()
});

export const signUpSchema = z
  .object({
    name: nameSchema('First name'),
    lastName: nameSchema('Last name'),
    email: emailSchema,
    password: passwordSchema,
    repeatPassword: z.string().min(1, 'Please repeat your password.')
  })
  .refine((data) => data.password === data.repeatPassword, {
    message: 'Passwords do not match.',
    path: ['repeatPassword']
  });

export const forgotPasswordSchema = z.object({
  email: emailSchema
});

export const resetPasswordFormSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password.')
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword']
  });

// Server action inputs.

export const forgotPasswordInputSchema = forgotPasswordSchema;

export const resetPasswordInputSchema = z.object({
  password: passwordSchema,
  token: z.string().min(1, 'Invalid or missing reset token.')
});

export type LoginValues = z.infer<typeof loginSchema>;
export type SignUpValues = z.infer<typeof signUpSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormValues = z.infer<typeof resetPasswordFormSchema>;
