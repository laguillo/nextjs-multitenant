import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Sample data for layout previews. Not read from the database.
const orgs = [
  {
    name: 'Acme Corp',
    slug: 'acme',
    owner: 'Ada Lovelace',
    members: 12,
    plan: 'Pro',
    health: 96
  },
  {
    name: 'Globex',
    slug: 'globex',
    owner: 'Grace Hopper',
    members: 5,
    plan: 'Free',
    health: 81
  },
  {
    name: 'Initech',
    slug: 'initech',
    owner: 'Alan Turing',
    members: 8,
    plan: 'Business',
    health: 99
  },
  {
    name: 'Umbrella',
    slug: 'umbrella',
    owner: 'Linus Torvalds',
    members: 2,
    plan: 'Free',
    health: 42
  }
];

export default function AdminOrganizationsPage() {
  return (
    <div className='mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 p-6 lg:p-10'>
      <div>
        <h1 className='text-2xl font-bold tracking-tight'>Organizations</h1>
        <p className='text-muted-foreground mt-1'>
          All tenants on the platform. Sample data.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className='text-base'>All tenants</CardTitle>
        </CardHeader>
        <CardContent className='p-0'>
          <div className='overflow-x-auto'>
            <table className='w-full text-sm'>
              <thead>
                <tr className='border-b'>
                  <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                    Organization
                  </th>
                  <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                    Owner
                  </th>
                  <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                    Members
                  </th>
                  <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                    Plan
                  </th>
                  <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                    Health
                  </th>
                </tr>
              </thead>
              <tbody>
                {orgs.map((o) => (
                  <tr
                    key={o.slug}
                    className='hover:bg-muted/40 border-b last:border-0'
                  >
                    <td className='px-4 py-3'>
                      <div className='font-medium'>{o.name}</div>
                      <div className='text-muted-foreground font-mono text-xs'>
                        /tenant/{o.slug}
                      </div>
                    </td>
                    <td className='text-muted-foreground px-4 py-3'>
                      {o.owner}
                    </td>
                    <td className='px-4 py-3'>{o.members}</td>
                    <td className='px-4 py-3'>
                      <Badge variant='secondary'>{o.plan}</Badge>
                    </td>
                    <td className='px-4 py-3'>
                      <div className='flex items-center gap-3'>
                        <div className='bg-muted h-2 w-24 overflow-hidden rounded-full'>
                          <div
                            className={`h-full rounded-full ${o.health >= 80 ? 'bg-emerald-500' : o.health >= 60 ? 'bg-amber-500' : 'bg-rose-500'}`}
                            style={{ width: `${o.health}%` }}
                          />
                        </div>
                        <span className='text-muted-foreground text-xs'>
                          {o.health}%
                        </span>
                      </div>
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
