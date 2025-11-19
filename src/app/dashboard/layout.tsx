import { stackServerApp } from '@/stack';
import { redirect } from 'next/navigation';
import AdminLayoutClient from '@/components/admin/AdminLayoutClient';
import DashboardLayoutContent from '@/components/dashboard/DashboardLayoutContent';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await stackServerApp.getUser();

  if (!user) {
    redirect('/handler/signin');
  }

  // Check if user is banned or pending deletion
  const accountStatus = user.serverMetadata?.accountStatus as string | undefined;

  if (accountStatus === 'banned' || accountStatus === 'pending_deletion') {
    redirect('/account-status');
  }

  return (
    <AdminLayoutClient userId={user.id}>
      <DashboardLayoutContent user={{
        displayName: user.displayName,
        primaryEmail: user.primaryEmail,
      }}>
        {children}
      </DashboardLayoutContent>
    </AdminLayoutClient>
  );
}