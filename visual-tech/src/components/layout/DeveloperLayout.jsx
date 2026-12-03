import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, FolderKanban, CheckSquare, Kanban,
  Calendar, Activity, Bell, User, Settings, LogOut, Code2, X, Menu, Search, Globe, ChevronDown
} from 'lucide-react';

const navItems = [
  { section: 'Main Menu', links: [
    { to: '/developer/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/developer/projects', icon: FolderKanban, label: 'My Projects' },
    { to: '/developer/tasks', icon: CheckSquare, label: 'My Tasks' },
    { to: '/developer/board', icon: Kanban, label: 'Task Board' },
  ]},
  { section: 'Workspace', links: [
    { to: '/developer/calendar', icon: Calendar, label: 'Calendar' },
    { to: '/developer/activity', icon: Activity, label: 'Activity' },
    { to: '/developer/notifications', icon: Bell, label: 'Notifications', badge: 4 },
  ]},
  { section: 'Account', links: [
    { to: '/developer/profile', icon: User, label: 'My Profile' },
    { to: '/developer/settings', icon: Settings, label: 'Settings' },
  ]},
];

export default function DeveloperLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleLogout() { logout(); navigate('/login', { replace: true }); }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#EAF5F2] text-[#183B3B] font-instrument">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-[#073B3B]/20 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-60 shrink-0 min-h-screen bg-[#E5F5F2] border-r border-[#D4E6E5] flex flex-col justify-between p-5 transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex flex-col gap-6">
          {/* Brand */}
          <div className="flex items-center justify-between px-2">
            <NavLink to="/developer/dashboard" className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-[#073B3B] text-white inline-flex items-center justify-center">
                <Code2 size={20} />
              </span>
              <span className="font-wix font-bold text-xl text-[#073B3B]">Visual Tech</span>
            </NavLink>
            <button className="lg:hidden p-1.5 rounded-full hover:bg-[#E2F4F3]" onClick={() => setSidebarOpen(false)} aria-label="Close navigation">
              <X size={20} />
            </button>
          </div>

          {/* Nav */}
          <nav aria-label="Primary navigation" className="flex flex-col gap-5">
            {navItems.map(({ section, links }) => (
              <div key={section} className="flex flex-col gap-1.5">
                <span className="font-instrument text-[11px] font-semibold text-[#516261] uppercase px-3 mb-1 tracking-wider">{section}</span>
                {links.map(({ to, icon: Icon, label, badge }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      `flex items-center ${badge ? 'justify-between' : 'gap-3'} px-3 py-2 rounded-full transition-colors duration-150 ${
                        isActive ? 'bg-[#073B3B] text-white' : 'text-[#183B3B] hover:bg-[#E2F4F3]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-3">
                          <span className={`w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 ${isActive ? 'bg-white/15' : 'bg-[#D8F0E8] text-[#073B3B]'}`}>
                            <Icon size={16} />
                          </span>
                          <span className="font-instrument text-sm">{label}</span>
                        </span>
                        {badge && (
                          <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#073B3B] text-white text-[11px] font-semibold tabular-nums">{badge}</span>
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            ))}
          </nav>
        </div>

        {/* Profile + Logout */}
        <div className="pt-4 border-t border-[#D4E6E5] flex flex-col gap-3">
          <div className="flex items-center gap-3 px-2 py-1.5 rounded-lg bg-white border border-[#D4E6E5]">
            <img src={user?.profile_image} alt={user?.full_name} className="w-9 h-9 rounded-full object-cover shrink-0" />
            <div className="min-w-0">
              <p className="font-instrument text-sm font-semibold text-[#183B3B] truncate">{user?.full_name}</p>
              <p className="font-instrument text-xs text-[#516261] truncate">Senior Developer</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2 rounded-full text-[#516261] hover:bg-[#E2F4F3] hover:text-[#183B3B] transition-colors duration-150">
            <span className="w-7 h-7 rounded-full bg-[#D8F0E8] text-[#073B3B] inline-flex items-center justify-center shrink-0"><LogOut size={16} /></span>
            <span className="font-instrument text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-[#EAF5F2] border-b border-[#D4E6E5] px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button className="lg:hidden p-2 rounded-full bg-white border border-[#D4E6E5]" onClick={() => setSidebarOpen(true)} aria-label="Open navigation">
              <Menu size={20} />
            </button>
            <div className="relative flex-1">
              <Search size={16} className="text-[#516261] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input type="search" placeholder="Search tasks, projects, or IDs..." aria-label="Global search" className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#D4E6E5] text-sm text-[#183B3B] placeholder:text-[#516261] focus:outline-none focus:ring-2 focus:ring-[#073B3B]/20" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications (4 unread)" className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#D4E6E5] text-[#183B3B] hover:bg-[#E2F4F3] transition-colors">
              <Bell size={16} />
              <span aria-hidden className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#073B3B] text-white text-[11px] font-semibold tabular-nums">4</span>
            </button>
            <button className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#D4E6E5] text-[#183B3B] hover:bg-[#E2F4F3] transition-colors">
              <span className="font-instrument text-xs font-semibold">EN</span>
              <Globe size={16} className="text-[#516261]" />
            </button>
            <button className="inline-flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-white border border-[#D4E6E5] hover:bg-[#E2F4F3] transition-colors">
              <img src={user?.profile_image} alt={user?.full_name} className="w-8 h-8 rounded-full object-cover" />
              <div className="hidden md:flex flex-col items-start text-left">
                <span className="font-instrument text-xs font-semibold text-[#183B3B] leading-tight">{user?.full_name}</span>
                <span className="font-instrument text-[11px] text-[#516261] leading-tight">Full-Stack Dev</span>
              </div>
              <ChevronDown size={16} className="text-[#516261] hidden md:block" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8 flex flex-col gap-6 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
