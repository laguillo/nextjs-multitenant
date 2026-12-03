import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SettingsPage() {
  return (
    <div className='mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 p-6 md:p-10'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight'>Settings</h1>
        <p className='text-muted-foreground mt-1'>
          Manage your profile and preferences. Sample form, not saved.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>This is how other members see you.</CardDescription>
        </CardHeader>
        <CardContent className='grid gap-5 sm:grid-cols-2'>
          <div className='grid gap-2'>
            <Label htmlFor='display-name'>Display name</Label>
            <Input id='display-name' defaultValue='Ada Lovelace' />
          </div>
          <div className='grid gap-2'>
            <Label htmlFor='job-title'>Job title</Label>
            <Input id='job-title' placeholder='e.g. Product engineer' />
          </div>
          <div className='grid gap-2 sm:col-span-2'>
            <Label htmlFor='bio'>Bio</Label>
            <Input id='bio' placeholder='A short line about you' />
          </div>
        </CardContent>
        <CardFooter className='justify-end gap-2'>
          <Button variant='outline'>Cancel</Button>
          <Button>Save changes</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Choose which emails you want to receive.
          </CardDescription>
        </CardHeader>
        <CardContent className='grid gap-3 text-sm'>
          <label className='flex items-center gap-3'>
            <input
              type='checkbox'
              defaultChecked
              className='size-4 accent-violet-600'
            />{' '}
            Invitations and membership changes
          </label>
          <label className='flex items-center gap-3'>
            <input
              type='checkbox'
              defaultChecked
              className='size-4 accent-violet-600'
            />{' '}
            Project updates
          </label>
          <label className='flex items-center gap-3'>
            <input type='checkbox' className='size-4 accent-violet-600' />{' '}
            Product news
          </label>
        </CardContent>
      </Card>
    </div>
  );
}
