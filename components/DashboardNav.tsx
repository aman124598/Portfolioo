'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, Briefcase, FolderOpen, LogOut, ArrowUpRight } from 'lucide-react';

export function DashboardNav() {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/projects', label: 'Projects', icon: FolderOpen },
    { href: '/dashboard/blogs', label: 'Blogs', icon: FileText },
    { href: '/dashboard/experiences', label: 'Experiences', icon: Briefcase },
  ];

  return <header className="desk">
    <div>
      <Link href="/dashboard" aria-label="Dashboard" className="brand">a<span>.</span></Link>
      <Link href="/">View site <ArrowUpRight size={16}/></Link>
      <button onClick={handleLogout}><LogOut size={16}/>Sign out</button>
    </div>
    <nav>{navItems.map(({href, label, icon: Icon}) =>
      <Link key={href} href={href} aria-current={pathname === href || (href !== "/dashboard" && pathname.startsWith(href+"/")) ? "page" : undefined}>
        <Icon size={16}/>{label}
      </Link>)}</nav>
  </header>
}
