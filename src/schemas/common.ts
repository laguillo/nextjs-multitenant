import { z } from 'zod';
import {
  EMAIL_MAX_LENGTH,
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
  ORG_SLUG_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH
} from '@/constants/auth';

export const emailSchema = z
  .email('Please enter a valid email address.')
  .max(
    EMAIL_MAX_LENGTH,
    `Email must be at most ${EMAIL_MAX_LENGTH} characters.`
  );

export const passwordSchema = z
  .string()
  .min(1, 'Password is required.')
  .min(
    PASSWORD_MIN_LENGTH,
    `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`
  )
  .max(
    PASSWORD_MAX_LENGTH,
    `Password must be at most ${PASSWORD_MAX_LENGTH} characters.`
  )
  .regex(
    /[^A-Za-z0-9]/,
    'Password must contain at least one special character.'
  );

export const nameSchema = (label: string) =>
  z
    .string()
    .trim()
    .min(NAME_MIN_LENGTH, `${label} is required.`)
    .max(
      NAME_MAX_LENGTH,
      `${label} must be at most ${NAME_MAX_LENGTH} characters.`
    );

export const idSchema = z.string().trim().min(1, 'Id is required.');

export const orgSlugSchema = z
  .string()
  .trim()
  .min(1, 'Slug is required.')
  .max(
    ORG_SLUG_MAX_LENGTH,
    `Slug must be at most ${ORG_SLUG_MAX_LENGTH} characters.`
  )
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    'Slug may only contain lowercase letters, numbers and hyphens.'
  );

// Redirect targets taken from query strings. Only same-site paths are allowed,
// so `?callbackURL=https://evil.example` cannot send users off the site.
export const safeRedirectSchema = z
  .string()
  .startsWith('/', 'Redirect must be a relative path.')
  .refine(
    (value) => !value.startsWith('//') && !value.startsWith('/\\'),
    'Redirect must be a relative path.'
  );

/** Returns the redirect path if it is a safe relative path, otherwise null. */
export function safeRedirect(value: unknown): string | null {
  const parsed = safeRedirectSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}

/** Returns the first validation message, or a generic one. */
export function firstZodMessage(error: z.ZodError): string {
  return error.issues[0]?.message ?? 'Invalid input.';
}
