// Limits and role names shared by schemas, forms and auth config.

export const EMAIL_MAX_LENGTH = 254;

export const NAME_MIN_LENGTH = 2;
export const NAME_MAX_LENGTH = 50;

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 100;

export const ORG_SLUG_MAX_LENGTH = 100;

export const ORG_ROLES = ['owner', 'member'] as const;
export type OrgRole = (typeof ORG_ROLES)[number];
