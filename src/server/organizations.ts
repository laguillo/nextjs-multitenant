'use server';

import { headers } from 'next/headers';
import prisma from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { orgSlugSchema } from '@/schemas/common';

export async function getOrganizations() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return [];

  const members = await prisma.member.findMany({
    where: { userId: session.user.id },
    include: { organization: true }
  });

  return members.map((m) => m.organization);
}

/** Returns the first organization of the signed-in user, or null. */
export async function getActiveOrganization() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;

  const member = await prisma.member.findFirst({
    where: { userId: session.user.id },
    include: { organization: true }
  });

  return member?.organization ?? null;
}

/**
 * Returns an organization with its members, only when the signed-in user is a
 * member of it. Returns null otherwise, so member lists and emails are not
 * exposed to anonymous callers or to users of other organizations.
 */
export async function getOrganizationBySlug(slug: string) {
  const parsed = orgSlugSchema.safeParse(slug);
  if (!parsed.success) return null;

  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) return null;

    const org = await prisma.organization.findUnique({
      where: { slug: parsed.data },
      include: {
        members: {
          include: {
            user: { select: { id: true, name: true, email: true, image: true } }
          }
        }
      }
    });

    const isMember = org?.members.some((m) => m.userId === session.user.id);
    return isMember ? org : null;
  } catch (error) {
    console.error('[getOrganizationBySlug]', error);
    return null;
  }
}
