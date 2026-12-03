import prisma from '@/lib/prisma';
import { isAuthenticated } from '@/server/users';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default async function TenantSettingsPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await isAuthenticated();

  const [org, membership] = await Promise.all([
    prisma.organization.findUnique({
      where: { slug },
      select: { name: true, slug: true, createdAt: true }
    }),
    prisma.member.findFirst({
      where: { organization: { slug }, userId: session!.user.id },
      select: { role: true }
    })
  ]);

  return (
    <div className='mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 p-6 md:p-10'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight'>Settings</h1>
        <p className='text-muted-foreground mt-1'>
          Organization details. Editing is not available yet.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Organization</CardTitle>
          <CardDescription>
            Shown to every member of this organization.
          </CardDescription>
        </CardHeader>
        <CardContent className='grid gap-4 text-sm sm:grid-cols-2'>
          <div>
            <p className='text-muted-foreground text-xs uppercase'>Name</p>
            <p className='font-medium'>{org?.name}</p>
          </div>
          <div>
            <p className='text-muted-foreground text-xs uppercase'>
              Tenant URL
            </p>
            <p className='font-mono'>/tenant/{org?.slug}</p>
          </div>
          <div>
            <p className='text-muted-foreground text-xs uppercase'>Created</p>
            <p>{org?.createdAt.toLocaleDateString()}</p>
          </div>
          <div>
            <p className='text-muted-foreground text-xs uppercase'>Your role</p>
            <Badge className='capitalize'>{membership?.role ?? '—'}</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
