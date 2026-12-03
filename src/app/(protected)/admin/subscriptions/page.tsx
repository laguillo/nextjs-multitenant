import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';

// Sample data for layout previews. Not read from the database.
const metrics = [
  { label: 'MRR', value: '$4,820', delta: '+12%' },
  { label: 'Active subscriptions', value: '64', delta: '+5' },
  { label: 'Churn (30d)', value: '1.8%', delta: '-0.4%' }
];

const subs = [
  {
    org: 'Acme Corp',
    plan: 'Business',
    amount: '$79',
    status: 'Active',
    renews: 'Jan 3, 2027'
  },
  {
    org: 'Initech',
    plan: 'Pro',
    amount: '$19',
    status: 'Active',
    renews: 'Jan 9, 2027'
  },
  {
    org: 'Globex',
    plan: 'Pro',
    amount: '$19',
    status: 'Past due',
    renews: 'Dec 5, 2026'
  },
  {
    org: 'Umbrella',
    plan: 'Free',
    amount: '$0',
    status: 'Trialing',
    renews: 'Dec 20, 2026'
  }
];

const statusVariant = {
  Active: 'outline',
  'Past due': 'destructive',
  Trialing: 'secondary'
} as const;

export default function AdminSubscriptionsPage() {
  return (
    <div className='mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 p-6 lg:p-10'>
      <div>
        <h1 className='text-2xl font-bold tracking-tight'>Subscriptions</h1>
        <p className='text-muted-foreground mt-1'>
          Revenue and plan status across tenants. Sample data.
        </p>
      </div>

      <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
        {metrics.map((m) => (
          <Card key={m.label}>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium'>{m.label}</CardTitle>
              <CardDescription>{m.delta} vs last month</CardDescription>
            </CardHeader>
            <CardContent>
              <p className='text-2xl font-bold'>{m.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className='text-base'>Subscriptions</CardTitle>
        </CardHeader>
        <CardContent className='p-0'>
          <table className='w-full text-sm'>
            <thead>
              <tr className='border-b'>
                <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                  Organization
                </th>
                <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                  Plan
                </th>
                <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                  Amount
                </th>
                <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                  Status
                </th>
                <th className='text-muted-foreground px-4 py-3 text-left font-medium'>
                  Renews
                </th>
              </tr>
            </thead>
            <tbody>
              {subs.map((s) => (
                <tr
                  key={s.org}
                  className='hover:bg-muted/40 border-b last:border-0'
                >
                  <td className='px-4 py-3 font-medium'>{s.org}</td>
                  <td className='px-4 py-3'>{s.plan}</td>
                  <td className='px-4 py-3'>{s.amount}</td>
                  <td className='px-4 py-3'>
                    <Badge
                      variant={
                        statusVariant[s.status as keyof typeof statusVariant]
                      }
                    >
                      {s.status}
                    </Badge>
                  </td>
                  <td className='text-muted-foreground px-4 py-3'>
                    {s.renews}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
