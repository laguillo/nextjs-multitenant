import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FolderOpen, Plus } from 'lucide-react';

// Sample data for layout previews. Not read from the database.
const projects = [
  {
    name: 'Website redesign',
    org: 'Acme Corp',
    members: 4,
    status: 'Active',
    progress: 72
  },
  {
    name: 'Billing migration',
    org: 'Globex',
    members: 2,
    status: 'Review',
    progress: 45
  },
  {
    name: 'Onboarding emails',
    org: 'Acme Corp',
    members: 3,
    status: 'Active',
    progress: 90
  },
  {
    name: 'Mobile API v2',
    org: 'Initech',
    members: 5,
    status: 'Paused',
    progress: 20
  },
  {
    name: 'Analytics dashboard',
    org: 'Globex',
    members: 1,
    status: 'Done',
    progress: 100
  }
] as const;

const statusVariant = {
  Active: 'default',
  Review: 'secondary',
  Paused: 'outline',
  Done: 'secondary'
} as const;

export default function ProjectsPage() {
  return (
    <div className='mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 p-6 md:p-10'>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <h1 className='text-3xl font-bold tracking-tight'>Projects</h1>
          <p className='text-muted-foreground mt-1'>
            Track work across your organizations. Sample data.
          </p>
        </div>
        <Button>
          <Plus /> New project
        </Button>
      </div>

      <Card>
        <CardHeader className='flex flex-row items-center gap-2'>
          <FolderOpen className='text-muted-foreground size-4' />
          <CardTitle className='text-base'>All projects</CardTitle>
        </CardHeader>
        <CardContent className='p-0'>
          <div className='overflow-x-auto'>
            <table className='w-full text-sm'>
              <thead className='text-muted-foreground border-y text-left text-xs uppercase'>
                <tr>
                  <th className='px-6 py-3 font-medium'>Project</th>
                  <th className='px-6 py-3 font-medium'>Organization</th>
                  <th className='px-6 py-3 font-medium'>Members</th>
                  <th className='px-6 py-3 font-medium'>Progress</th>
                  <th className='px-6 py-3 font-medium'>Status</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr
                    key={p.name}
                    className='hover:bg-muted/40 border-b last:border-0'
                  >
                    <td className='px-6 py-4 font-medium'>{p.name}</td>
                    <td className='text-muted-foreground px-6 py-4'>{p.org}</td>
                    <td className='text-muted-foreground px-6 py-4'>
                      {p.members}
                    </td>
                    <td className='px-6 py-4'>
                      <div className='flex items-center gap-3'>
                        <div className='bg-muted h-2 w-28 overflow-hidden rounded-full'>
                          <div
                            className='h-full rounded-full bg-linear-to-r from-violet-500 to-pink-500'
                            style={{ width: `${p.progress}%` }}
                          />
                        </div>
                        <span className='text-muted-foreground text-xs'>
                          {p.progress}%
                        </span>
                      </div>
                    </td>
                    <td className='px-6 py-4'>
                      <Badge variant={statusVariant[p.status]}>
                        {p.status}
                      </Badge>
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
