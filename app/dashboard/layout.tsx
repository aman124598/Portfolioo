import { redirect } from 'next/navigation';
import { getAuthUser } from '@/lib/auth';
import { DashboardNav } from '@/components/DashboardNav';

// The Postgres driver uses fetch. Read the latest admin changes on every request.
export const fetchCache = "force-no-store"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getAuthUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="studio">
      <DashboardNav />
      <main className="workspace">
        {children}
      </main>
    </div>
  );
}

