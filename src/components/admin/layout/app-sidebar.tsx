'use client';

import * as React from 'react';
import {
  BarChart,
  CreditCard,
  LayoutDashboard,
  Layers,
  Settings,
  Users,
  Building2
} from 'lucide-react';

import { NavMain } from '@/components/admin/layout/nav-main';
import { NavSecondary } from '@/components/admin/layout/nav-secondary';
import { NavUser } from '@/components/admin/layout/nav-user';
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

const data = {
  navMain: [
    { title: 'Overview', url: '/admin', icon: LayoutDashboard },
    { title: 'Users', url: '/admin/users', icon: Users },
    { title: 'Organizations', url: '/admin/organizations', icon: Building2 },
    { title: 'Subscriptions', url: '/admin/subscriptions', icon: CreditCard }
  ],
  navSecondary: [
    { title: 'Analytics', url: '/admin/analytics', icon: BarChart },
    { title: 'Settings', url: '#', icon: Settings }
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
                <span className='text-base font-semibold'>Admin Panel</span>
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
