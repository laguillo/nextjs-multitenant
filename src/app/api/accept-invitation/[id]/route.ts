import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { idSchema } from '@/schemas/common';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const parsedId = idSchema.safeParse((await params).id);
  if (!parsedId.success) {
    return NextResponse.redirect(
      new URL('/dashboard?error=invitation-failed', request.url)
    );
  }
  const id = parsedId.data;
  const reqHeaders = await headers();

  const session = await auth.api.getSession({ headers: reqHeaders });

  if (!session) {
    const callbackURL = encodeURIComponent(`/api/accept-invitation/${id}`);
    return NextResponse.redirect(
      new URL(`/login?callbackURL=${callbackURL}`, request.url)
    );
  }

  try {
    const { member } = await auth.api.acceptInvitation({
      body: { invitationId: id },
      headers: reqHeaders
    });

    // Send the user to the organization they just joined, not the platform dashboard.
    const org = await prisma.organization.findUnique({
      where: { id: member.organizationId },
      select: { slug: true }
    });

    return NextResponse.redirect(
      new URL(org ? `/tenant/${org.slug}` : '/dashboard', request.url)
    );
  } catch (error) {
    console.error('[accept-invitation]', error);
    return NextResponse.redirect(
      new URL('/dashboard?error=invitation-failed', request.url)
    );
  }
}
