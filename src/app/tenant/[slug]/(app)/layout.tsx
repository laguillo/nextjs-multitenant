import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/tenant/layout/app-sidebar';
import { SiteHeader } from '@/components/tenant/layout/site-header';
import { userType } from '@/types/user';
import { requireTenantMember } from '@/lib/tenant';

export default async function TenantLayout({
  children,
  params
}: LayoutProps<'/tenant/[slug]'>) {
  const { slug } = await params;
  const { org, session } = await requireTenantMember(slug);

  return (
    <SidebarProvider>
      <AppSidebar
        variant='inset'
        user={session.user as userType}
        slug={org.slug}
        orgName={org.name}
      />
      <SidebarInset>
        <SiteHeader />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
