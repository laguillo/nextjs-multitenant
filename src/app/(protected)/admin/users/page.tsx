import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { UserPlus } from 'lucide-react';

// Sample data for layout previews. Not read from the database.
const users = [
  {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    role: 'admin',
    verified: true,
    status: 'Active',
    joined: 'Nov 2, 2026'
  },
  {
    name: 'Grace Hopper',
    email: 'grace@example.com',
    role: 'user',
    verified: true,
    status: 'Active',
    joined: 'Nov 18, 2026'
  },
  {
    name: 'Alan Turing',
    email: 'alan@example.com',
    role: 'user',
    verified: false,
    status: 'Pending',
    joined: 'Nov 29, 2026'
  },
  {
    name: 'Linus Torvalds',
    email: 'linus@example.com',
    role: 'user',
    verified: true,
    status: 'Suspended',
    joined: 'Oct 12, 2026'
  },
  {
    name: 'Margaret Hamilton',
    email: 'margaret@example.com',
    role: 'user',
    verified: true,
    status: 'Active',
    joined: 'Dec 1, 2026'
  }
];

const statusVariant = {
  Active: 'outline',
  Pending: 'secondary',
  Suspended: 'destructive'
} as const;

export default function AdminUsersPage() {
  return (
    <div className='mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 p-6 lg:p-10'>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <h1 className='text-2xl font-bold tracking-tight'>Users</h1>
          <p className='text-muted-foreground mt-1'>
            Search and manage platform accounts. Sample data.
          </p>
        </div>
        <Button>
          <UserPlus /> Invite user
        </Button>
      </div>

      <Card>
        <CardContent className='grid gap-4 p-0'>
          <div className='flex flex-wrap items-center gap-3 border-b p-4'>
            <Input placeholder='Search by name or email' className='max-w-sm' />
            <Badge variant='outline' className='ml-auto'>
              {users.length} users
            </Badge>
          </div>
          <div className='overflow-x-auto'>
            <table className='w-full text-sm'>
              <thead>
                <tr className='border-b'>
                  <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                    User
                  </th>
                  <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                    Role
                  </th>
                  <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                    Verified
                  </th>
                  <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                    Status
                  </th>
                  <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                    Joined
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr
                    key={u.email}
                    className='hover:bg-muted/40 border-b last:border-0'
                  >
                    <td className='px-4 py-3'>
                      <div className='flex items-center gap-3'>
                        <Avatar className='size-8'>
                          <AvatarFallback className='text-xs'>
                            {u.name
                              .split(' ')
                              .map((p) => p[0])
                              .join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className='font-medium'>{u.name}</div>
                          <div className='text-muted-foreground text-xs'>
                            {u.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className='px-4 py-3'>
                      <Badge
                        variant={u.role === 'admin' ? 'default' : 'secondary'}
                        className='capitalize'
                      >
                        {u.role}
                      </Badge>
                    </td>
                    <td className='px-4 py-3'>
                      <Badge variant={u.verified ? 'outline' : 'destructive'}>
                        {u.verified ? 'Verified' : 'Pending'}
                      </Badge>
                    </td>
                    <td className='px-4 py-3'>
                      <Badge
                        variant={
                          statusVariant[u.status as keyof typeof statusVariant]
                        }
                      >
                        {u.status}
                      </Badge>
                    </td>
                    <td className='text-muted-foreground px-4 py-3'>
                      {u.joined}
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
