"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, User, FolderGit2, Compass, Shield, Users, FileCheck, LogOut, ChevronRight } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Logo } from "@/components/ui/Logo";
import { Avatar } from "@/components/ui/index";
import { cn } from "@/lib/utils";

const DEV_LINKS   = [
  { href:"/dashboard", label:"Dashboard",  icon:LayoutDashboard },
  { href:"/profile",   label:"My Profile", icon:User },
  { href:"/projects",  label:"Projects",   icon:FolderGit2 },
  // { href:"/directory", label:"Directory",  icon:Compass },
];
const ADMIN_LINKS = [
  { href:"/admin",              label:"Overview",   icon:LayoutDashboard },
  { href:"/admin/developers",   label:"Developers", icon:Users },
  { href:"/admin/projects",     label:"Projects",   icon:FileCheck },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, logout, isAdmin } = useAuth();
  const pathname = usePathname();
  const links    = isAdmin ? ADMIN_LINKS : DEV_LINKS;

  return (
    <div className="flex min-h-screen bg-ink-50">
      <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-ink-100 bg-white">
        <div className="flex h-16 items-center border-b border-ink-100 px-5">
          <Logo size={32} />
        </div>

        {isAdmin && (
          <div className="mx-4 mt-4 flex items-center gap-2 rounded-2xl bg-amber-50 border border-amber-100 px-3 py-2.5">
            <Shield className="h-4 w-4 text-amber-600" />
            <span className="text-xs font-bold text-amber-700">Admin Panel</span>
          </div>
        )}

        <nav className="flex-1 space-y-0.5 overflow-y-auto p-4" aria-label="App navigation">
          {links.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link key={href} href={href}
                className={cn("flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-all",
                  active ? "bg-brand-50 text-brand-700 font-semibold" : "text-ink-600 hover:bg-ink-50 hover:text-ink-900"
                )}>
                <Icon className={cn("h-4 w-4", active ? "text-brand-600" : "text-ink-400")} />
                {label}
                {active && <ChevronRight className="ml-auto h-3.5 w-3.5 text-brand-400" />}
              </Link>
            );
          })}
        </nav>

        {user && (
          <div className="border-t border-ink-100 p-4">
            <div className="flex items-center gap-3 rounded-2xl p-2">
              <Avatar name={user.fullName} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink-900">{user.fullName}</p>
                <p className="truncate text-xs text-ink-500">{user.role}</p>
              </div>
              <button onClick={logout} title="Sign out" className="rounded-xl p-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-700 transition-colors">
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </aside>

      <main className="ml-64 flex-1 p-8 animate-fade-in" id="main-content">
        {children}
      </main>
    </div>
  );
}
