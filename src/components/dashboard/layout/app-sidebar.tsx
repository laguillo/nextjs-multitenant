'use client';

import { NavMain } from '@/components/dashboard/layout/nav-main';
import { NavSecondary } from '@/components/dashboard/layout/nav-secondary';
import { NavUser } from '@/components/dashboard/layout/nav-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { userType } from '@/types/user';
import {
  Building2,
  CreditCard,
  FolderOpen,
  HelpCircle,
  LayoutDashboard,
  Settings,
  Terminal
} from 'lucide-react';

const data = {
  navMain: [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
    {
      title: 'Organizations',
      url: '/dashboard/organizations',
      icon: Building2
    },
    { title: 'Projects', url: '/dashboard/projects', icon: FolderOpen },
    { title: 'Billing', url: '/dashboard/billing', icon: CreditCard }
  ],
  navSecondary: [
    { title: 'Settings', url: '/dashboard/settings', icon: Settings },
    { title: 'Get Help', url: '#', icon: HelpCircle }
  ]
};

export function AppSidebar({
  user,
  ...props
}: React.ComponentProps<typeof Sidebar> & { user: userType }) {
  return (
    <Sidebar collapsible='offcanvas' {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className='data-[slot=sidebar-menu-button]:p-1.5!'>
              <Link href='/'>
                <span className='text-base font-semibold'>My Workspace</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavSecondary items={data.navSecondary} className='mt-auto' />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  );
}
