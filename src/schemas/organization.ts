import { z } from 'zod';
import { ORG_ROLES, type OrgRole } from '@/constants/auth';
import { idSchema } from './common';

export const orgRoleSchema = z.enum(ORG_ROLES);

export const addMemberInputSchema = z.object({
  organizationId: idSchema,
  userId: idSchema,
  role: orgRoleSchema
});

export const removeMemberInputSchema = z.object({
  memberIdOrEmail: z.string().trim().min(1, 'Member is required.'),
  organizationId: idSchema
});

export const organizationIdInputSchema = z.object({
  organizationId: idSchema
});

export type { OrgRole };
