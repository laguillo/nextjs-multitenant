import prisma from '@/lib/prisma';
import { requireTenantMember } from '@/lib/tenant';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';

export default async function TenantMembersPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { org } = await requireTenantMember(slug);

  const members = await prisma.member.findMany({
    where: { organizationId: org.id },
    include: { user: { select: { name: true, email: true } } },
    orderBy: { createdAt: 'asc' }
  });

  return (
    <div className='mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 p-6 md:p-10'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight'>Members</h1>
        <p className='text-muted-foreground mt-1'>
          People with access to this organization.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className='text-base'>All members</CardTitle>
          <CardDescription>{members.length} total</CardDescription>
        </CardHeader>
        <CardContent className='p-0'>
          <div className='overflow-x-auto'>
            <table className='w-full text-sm'>
              <thead>
                <tr className='border-b'>
                  <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                    Name
                  </th>
                  <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                    Email
                  </th>
                  <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                    Role
                  </th>
                  <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                    Joined
                  </th>
                </tr>
              </thead>
              <tbody>
                {members.map((m) => (
                  <tr
                    key={m.id}
                    className='hover:bg-muted/40 border-b last:border-0'
                  >
                    <td className='px-4 py-3 font-medium'>{m.user.name}</td>
                    <td className='text-muted-foreground px-4 py-3'>
                      {m.user.email}
                    </td>
                    <td className='px-4 py-3'>
                      <Badge
                        variant={m.role === 'owner' ? 'default' : 'secondary'}
                        className='capitalize'
                      >
                        {m.role}
                      </Badge>
                    </td>
                    <td className='text-muted-foreground px-4 py-3'>
                      {m.createdAt.toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
