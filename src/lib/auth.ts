import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { nextCookies } from 'better-auth/next-js';
import { lastLoginMethod, organization } from 'better-auth/plugins';
import { admin } from 'better-auth/plugins/admin';
import { createAuthMiddleware, APIError } from 'better-auth/api';
import prisma from '@/lib/prisma';
import { firstZodMessage, passwordSchema } from '@/schemas/common';
import { idempotencyKey, sendEmail } from '@/lib/email';
import OrganizationInvitationEmail from '@/components/emails/organization-invitation';
import ForgotPasswordEmail from '@/components/emails/reset-password';
import VerifyEmail from '@/components/emails/verify-email';
import { member, owner } from './auth-permissions';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL;

export const auth = betterAuth({
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? 'DOMAIN',

  database: prismaAdapter(prisma, {
    provider: 'postgresql'
  }),

  // Cross-subdomain cookies: lets a session started on domain.com be visible on
  // org.domain.com. Disabled for localhost — browsers reject domain=localhost
  // cookies, so each subdomain keeps its own cookie in dev.
  advanced: {
    crossSubDomainCookies: {
      enabled: process.env.NEXT_PUBLIC_ROOT_DOMAIN !== 'localhost',
      domain: process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? 'domain.com'
    }
  },

  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      // Redirect to the app's verify-email page instead of the Better Auth
      // API endpoint, which returns raw JSON.
      const apiUrl = new URL(url);
      const token = apiUrl.searchParams.get('token') ?? '';
      const callbackURL =
        apiUrl.searchParams.get('callbackURL') ?? '/dashboard';
      const verifyUrl = `${APP_URL}/verificar-email?token=${token}&callbackURL=${encodeURIComponent(callbackURL)}`;

      await sendEmail({
        to: user.email,
        subject: 'Verify your email address',
        react: VerifyEmail({ username: user.name, verifyUrl }),
        idempotency: idempotencyKey('verify-email', url)
      });
    },
    sendOnSignUp: true
  },

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    autoSignIn: true,
    sendResetPassword: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        subject: 'Restore your password',
        react: ForgotPasswordEmail({
          username: user.name,
          resetUrl: url,
          userEmail: user.email
        }),
        idempotency: idempotencyKey('reset-password', url)
      });
    }
  },

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (
        ctx.path === '/sign-up/email' ||
        ctx.path === '/reset-password' ||
        ctx.path === '/change-password'
      ) {
        const body = (ctx.body ?? {}) as Record<string, unknown>;
        // reset-password and change-password send `newPassword`.
        const password = body.newPassword ?? body.password;
        const result = passwordSchema.safeParse(password);
        if (!result.success) {
          throw new APIError('BAD_REQUEST', {
            message: firstZodMessage(result.error)
          });
        }
      }
    })
  },

  plugins: [
    organization({
      sendInvitationEmail: async (data) => {
        const inviteLink = `${APP_URL}/api/accept-invitation/${data.id}`;

        await sendEmail({
          to: data.email,
          subject: `You've been invited to join ${data.organization.name}`,
          react: OrganizationInvitationEmail({
            email: data.email,
            invitedByUsername: data.inviter.user.name,
            invitedByEmail: data.inviter.user.email,
            teamName: data.organization.name,
            inviteLink
          }),
          idempotency: idempotencyKey('organization-invitation', data.id)
        });
      },
      roles: {
        owner,
        member
      }
    }),
    admin(),
    lastLoginMethod(),
    nextCookies()
  ]
});

export type Session = typeof auth.$Infer.Session;
export type User = typeof auth.$Infer.Session.user;
