import { createHash } from 'node:crypto';
import { Resend } from 'resend';
import type { ReactElement } from 'react';

let client: Resend | null = null;

function getResend(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not set.');
  }
  client ??= new Resend(apiKey);
  return client;
}

export const sender = () =>
  `${process.env.EMAIL_SENDER_NAME} <${process.env.EMAIL_SENDER_ADDRESS}>`;

/**
 * Stable idempotency key derived from a value that is unique per email
 * (token URL, invitation id). Resend keeps keys for 24h and rejects
 * different payloads reusing the same key, so retries never double-send.
 */
export const idempotencyKey = (prefix: string, value: string) =>
  `${prefix}/${createHash('sha256').update(value).digest('hex')}`;

/**
 * Sends a transactional email with Resend. The SDK returns { data, error }
 * instead of throwing, so errors are converted to exceptions here; otherwise
 * Better Auth would report success for emails that were never delivered.
 */
export async function sendEmail({
  to,
  subject,
  react,
  idempotency
}: {
  to: string;
  subject: string;
  react: ReactElement;
  idempotency?: string;
}) {
  const { data, error } = await getResend().emails.send(
    { from: sender(), to, subject, react },
    idempotency ? { idempotencyKey: idempotency } : undefined
  );

  if (error) {
    console.error('[email] Resend error:', error.name, error.message);
    throw new Error(`Failed to send email: ${error.message}`);
  }

  return data;
}
