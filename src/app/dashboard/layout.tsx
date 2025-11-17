import { stackServerApp } from '@/stack';
import { redirect } from 'next/navigation';
import AdminLayoutClient from '@/components/AdminLayoutClient';
import DashboardLayoutContent from '@/components/DashboardLayoutContent';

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


function AdminLayoutContent({ 
  children, 
  user 
}: { 
  children: React.ReactNode;
  user: { displayName: string | null; primaryEmail: string | null };
}) {
  const pathname = usePathname();
  
  // Hide dashboard sidebar on edit pages for full-screen experience
  const isEditPage = pathname?.includes('/resumes/') && pathname?.includes('/edit');

  return (
    <div className="relative h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-purple-50/30 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900 flex overflow-hidden">
      {/* Premium animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/10 dark:bg-blue-500/5 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-400/10 dark:bg-purple-500/5 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-400/10 dark:bg-pink-500/5 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Sidebar - Hidden on edit pages */}
      {!isEditPage && (
        <DashboardSidebar user={user} />
      )}

      {/* Main Content */}
      <main className="relative flex-1 overflow-y-auto">
        {isEditPage ? (
          // Edit page: full-screen, no padding
          <AdminContent>
            {children}
          </AdminContent>
        ) : (
          // Normal pages: contained with padding
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <AdminContent>
              {children}
            </AdminContent>
          </div>
        )}
      </main>
    </div>
  );
}

