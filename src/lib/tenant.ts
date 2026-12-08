import { cache } from 'react';
import { headers } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import { isAuthenticated } from '@/server/users';

/**
 * Checks that the current request may access the tenant `slug` and returns
 * the org, session and membership. Calls `notFound()` when the org does not
 * exist and redirects to the tenant login when there is no session or the
 * user is not a member.
 *
 * Call it in the tenant layout and in every tenant page that reads tenant
 * data. Pages render in parallel with the layout (and can render without it),
 * so the layout's check alone does not protect them. `cache` runs the checks
 * once per request no matter how many components call it.
 */
export const requireTenantMember = cache(async (slug: string) => {
  const org = await prisma.organization.findUnique({
    where: { slug },
    select: { id: true, name: true, slug: true, createdAt: true }
  });

  if (!org) notFound();

  // The proxy sets x-tenant on subdomain requests (slug.domain.com).
  // Direct path access (/tenant/[slug]) does not have this header.
  // On subdomain: redirect to /login — the proxy rewrites it to /tenant/[slug]/login.
  // On path access: redirect to the full tenant login path directly.
  const requestHeaders = await headers();
  const loginPath =
    requestHeaders.get('x-tenant') !== null
      ? '/login'
      : `/tenant/${slug}/login`;

  const session = await isAuthenticated();

  if (!session) {
    redirect(`${loginPath}?error=not-authenticated`);
  }

  const member = await prisma.member.findFirst({
    where: { organizationId: org.id, userId: session.user.id },
    select: { role: true }
  });

  if (!member) {
    redirect(`${loginPath}?error=no-member`);
  }

  return { org, session, member };
});
