import { stackServerApp } from '@/src/stack';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import AdminLayoutClient from '@/components/AdminLayoutClient';
import AdminContent from '@/components/AdminContent';
import DashboardSidebar from '@/components/DashboardSidebar';
import DashboardSidebarSkeleton from '@/components/DashboardSidebarSkeleton';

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
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900 flex">
        {/* Sidebar */}
        <Suspense fallback={<DashboardSidebarSkeleton />}>
          <DashboardSidebar />
        </Suspense>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AdminContent>
              {children}
            </AdminContent>
          </div>
        </main>
      </div>
    </AdminLayoutClient>
  );
}

