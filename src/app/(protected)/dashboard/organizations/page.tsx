import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import { Building2, Users } from 'lucide-react';

// Sample data for layout previews. Not read from the database.
const organizations = [
  {
    name: 'Acme Corp',
    slug: 'acme',
    role: 'Owner',
    members: 12,
    plan: 'Pro',
    color: 'from-violet-500 to-violet-800'
  },
  {
    name: 'Globex',
    slug: 'globex',
    role: 'Member',
    members: 5,
    plan: 'Free',
    color: 'from-pink-500 to-rose-800'
  },
  {
    name: 'Initech',
    slug: 'initech',
    role: 'Owner',
    members: 8,
    plan: 'Business',
    color: 'from-amber-500 to-orange-600'
  }
];

export default function OrganizationsPage() {
  return (
    <div className='mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 p-6 md:p-10'>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <h1 className='text-3xl font-bold tracking-tight'>Organizations</h1>
          <p className='text-muted-foreground mt-1'>
            Every workspace you belong to. Sample data.
          </p>
        </div>
        <Button variant='outline'>
          <Building2 /> Create organization
        </Button>
      </div>

      <div className='grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3'>
        {organizations.map((org) => (
          <Card key={org.slug} className='overflow-hidden p-0'>
            <div className={`h-20 bg-linear-to-br ${org.color}`} />
            <CardHeader className='-mt-8 flex flex-row items-end gap-3'>
              <Avatar className='border-background size-14 border-4'>
                <AvatarFallback className='font-semibold'>
                  {org.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className='min-w-0 pb-1'>
                <CardTitle className='truncate text-lg'>{org.name}</CardTitle>
                <CardDescription className='font-mono text-xs'>
                  /tenant/{org.slug}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className='flex items-center gap-2 text-sm'>
              <Badge variant='secondary'>{org.role}</Badge>
              <Badge variant='outline'>{org.plan}</Badge>
            </CardContent>
            <CardFooter className='text-muted-foreground flex items-center justify-between text-sm'>
              <span className='flex items-center gap-1.5'>
                <Users className='size-4' /> {org.members} members
              </span>
              <Button variant='ghost' size='sm'>
                Open
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
