import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Check, CreditCard } from 'lucide-react';

// Sample data for layout previews. Not read from the database.
const usage = [
  { label: 'Seats', used: 12, limit: 25 },
  { label: 'Projects', used: 8, limit: 10 },
  { label: 'Storage (GB)', used: 3.2, limit: 10 }
];

const plans = [
  {
    name: 'Free',
    price: '$0',
    features: ['1 organization', 'Up to 3 members', 'Community support']
  },
  {
    name: 'Pro',
    price: '$19',
    features: ['5 organizations', 'Up to 25 members', 'Email support'],
    current: true
  },
  {
    name: 'Business',
    price: '$79',
    features: [
      'Unlimited organizations',
      'SSO and audit log',
      'Priority support'
    ]
  }
];

export default function BillingPage() {
  return (
    <div className='mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 p-6 md:p-10'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight'>Billing</h1>
        <p className='text-muted-foreground mt-1'>
          Plan, usage and invoices. Sample data.
        </p>
      </div>

      <div className='grid grid-cols-1 gap-5 lg:grid-cols-3'>
        <Card className='lg:col-span-2'>
          <CardHeader>
            <CardTitle>Current plan</CardTitle>
            <CardDescription>
              Pro, billed monthly. Renews on Jan 3, 2027.
            </CardDescription>
          </CardHeader>
          <CardContent className='grid gap-5'>
            {usage.map((u) => {
              const pct = Math.round((u.used / u.limit) * 100);
              return (
                <div key={u.label} className='grid gap-2'>
                  <div className='flex justify-between text-sm'>
                    <span className='font-medium'>{u.label}</span>
                    <span className='text-muted-foreground'>
                      {u.used} / {u.limit}
                    </span>
                  </div>
                  <div className='bg-muted h-2.5 overflow-hidden rounded-full'>
                    <div
                      className='h-full rounded-full bg-linear-to-r from-violet-500 to-pink-500'
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className='flex items-center gap-2'>
              <CreditCard className='size-4' /> Payment method
            </CardTitle>
            <CardDescription>Visa ending in 4242</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant='outline' className='w-full'>
              Update card
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className='grid grid-cols-1 gap-5 md:grid-cols-3'>
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={plan.current ? 'ring-2 ring-violet-500' : undefined}
          >
            <CardHeader>
              <div className='flex items-center justify-between'>
                <CardTitle className='text-lg'>{plan.name}</CardTitle>
                {plan.current && <Badge>Current</Badge>}
              </div>
              <CardDescription>
                <span className='text-foreground text-3xl font-bold'>
                  {plan.price}
                </span>
                <span> / month</span>
              </CardDescription>
            </CardHeader>
            <CardContent className='grid gap-2.5 text-sm'>
              {plan.features.map((f) => (
                <p key={f} className='flex items-center gap-2'>
                  <Check className='size-4 text-emerald-500' /> {f}
                </p>
              ))}
              <Button
                variant={plan.current ? 'secondary' : 'default'}
                className='mt-3 w-full'
                disabled={plan.current}
              >
                {plan.current ? 'Current plan' : 'Choose plan'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
