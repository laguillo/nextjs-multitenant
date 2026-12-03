'use server';

import { headers } from 'next/headers';
import prisma from '@/lib/prisma';
import { auth } from '@/lib/auth';
import {
  addMemberInputSchema,
  organizationIdInputSchema,
  removeMemberInputSchema
} from '@/schemas/organization';
import { firstZodMessage } from '@/schemas/common';
import { type OrgRole } from '@/constants/auth';

export type { OrgRole };

type ActionResult =
  { success: true; error: null } | { success: false; error: string };

const hasRole = (role: string, wanted: OrgRole) =>
  role
    .split(',')
    .map((r) => r.trim())
    .includes(wanted);

/** Returns the caller's membership in the org, or null when not a member. */
async function getCallerMembership(organizationId: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;

  const membership = await prisma.member.findFirst({
    where: { organizationId, userId: session.user.id }
  });
  return membership ? { session, membership } : null;
}

/**
 * Adds a member to an organization. Only owners of that organization may do
 * this. Better Auth's addMember endpoint does not check the caller, so the
 * check is done here before calling it.
 */
export const addMember = async (input: unknown): Promise<ActionResult> => {
  const parsed = addMemberInputSchema.safeParse(input);
  if (!parsed.success)
    return { success: false, error: firstZodMessage(parsed.error) };

  const { organizationId, userId, role } = parsed.data;

  try {
    const caller = await getCallerMembership(organizationId);
    if (!caller || !hasRole(caller.membership.role, 'owner')) {
      return {
        success: false,
        error: 'You do not have permission to add members.'
      };
    }

    await auth.api.addMember({
      body: { userId, organizationId, role }
    });

    return { success: true, error: null };
  } catch (error) {
    console.error('[addMember]', error);
    return { success: false, error: 'Failed to add member.' };
  }
};

export const removeMember = async (input: unknown): Promise<ActionResult> => {
  const parsed = removeMemberInputSchema.safeParse(input);
  if (!parsed.success)
    return { success: false, error: firstZodMessage(parsed.error) };

  try {
    // Passing headers makes Better Auth check the caller's `member:delete`
    // permission for this organization.
    await auth.api.removeMember({
      headers: await headers(),
      body: {
        memberIdOrEmail: parsed.data.memberIdOrEmail,
        organizationId: parsed.data.organizationId
      }
    });

    return { success: true, error: null };
  } catch (error) {
    console.error('[removeMember]', error);
    return { success: false, error: 'Failed to remove member.' };
  }
};

/** Lists the members of an org. Only members of that org can read them. */
export const getMembersByOrg = async (organizationId: string) => {
  const parsed = organizationIdInputSchema.safeParse({ organizationId });
  if (!parsed.success) return [];

  try {
    const caller = await getCallerMembership(organizationId);
    if (!caller) return [];

    return await prisma.member.findMany({
      where: { organizationId },
      include: {
        user: { select: { id: true, name: true, email: true, image: true } }
      }
    });
  } catch (error) {
    console.error('[getMembersByOrg]', error);
    return [];
  }
};

export const getCurrentMember = async (organizationId: string) => {
  const parsed = organizationIdInputSchema.safeParse({ organizationId });
  if (!parsed.success) return null;

  const caller = await getCallerMembership(organizationId);
  return caller?.membership ?? null;
};
