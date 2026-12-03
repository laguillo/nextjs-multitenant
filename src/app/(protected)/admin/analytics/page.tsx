import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';

// Sample data for layout previews. Not read from the database.
const signups = [32, 45, 38, 52, 61, 58, 74, 69, 83, 77, 91, 104];
const months = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec'
];
const max = Math.max(...signups);

const sources = [
  { name: 'Direct', pct: 42, color: 'bg-violet-500' },
  { name: 'GitHub', pct: 31, color: 'bg-pink-500' },
  { name: 'Railway', pct: 18, color: 'bg-amber-500' },
  { name: 'Other', pct: 9, color: 'bg-emerald-500' }
];

export default function AdminAnalyticsPage() {
  return (
    <div className='mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 p-6 lg:p-10'>
      <div>
        <h1 className='text-2xl font-bold tracking-tight'>Analytics</h1>
        <p className='text-muted-foreground mt-1'>
          Signups and acquisition. Sample data.
        </p>
      </div>

      <div className='grid grid-cols-1 gap-5 lg:grid-cols-3'>
        <Card className='lg:col-span-2'>
          <CardHeader>
            <CardTitle>Signups per month</CardTitle>
            <CardDescription>Last 12 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className='flex h-64 items-end gap-2'>
              {signups.map((v, i) => (
                <div
                  key={months[i]}
                  className='flex h-full flex-1 flex-col items-center justify-end gap-2'
                >
                  <div
                    className='w-full rounded-t-md bg-linear-to-t from-violet-600 to-pink-500'
                    style={{ height: `${(v / max) * 200}px` }}
                    title={`${months[i]}: ${v}`}
                  />
                  <span className='text-muted-foreground text-[10px]'>
                    {months[i]}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Acquisition</CardTitle>
            <CardDescription>Where new users come from</CardDescription>
          </CardHeader>
          <CardContent className='grid gap-4'>
            {sources.map((s) => (
              <div key={s.name} className='grid gap-1.5'>
                <div className='flex justify-between text-sm'>
                  <span className='font-medium'>{s.name}</span>
                  <span className='text-muted-foreground'>{s.pct}%</span>
                </div>
                <div className='bg-muted h-2 overflow-hidden rounded-full'>
                  <div
                    className={`h-full rounded-full ${s.color}`}
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
