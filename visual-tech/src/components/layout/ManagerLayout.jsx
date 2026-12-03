import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, FolderKanban, CheckSquare, UserPlus, Users, Inbox,
  BarChart3, FileSpreadsheet, Calendar, Target, History, Settings, UserCircle,
  LifeBuoy, LogOut, X, Menu, Search, Bell, ChevronDown, ChevronRight, Layers, PanelLeft, Plus
} from 'lucide-react';

const navGroups = [
  { links: [
    { to: '/manager/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/manager/projects', icon: FolderKanban, label: 'Projects' },
    { to: '/manager/tasks', icon: CheckSquare, label: 'My Tasks' },
    { to: '/manager/assignments', icon: UserPlus, label: 'Task Assignment' },
    { to: '/manager/team', icon: Users, label: 'Team Members' },
    { to: '/manager/inbox', icon: Inbox, label: 'Inbox', badge: 4 },
  ]},
  { section: 'Reporting', links: [
    { to: '/manager/analytics', icon: BarChart3, label: 'Analytics' },
    { to: '/manager/reports', icon: FileSpreadsheet, label: 'Reports' },
  ]},
  { section: 'Management', links: [
    { to: '/manager/calendar', icon: Calendar, label: 'Calendar' },
    { to: '/manager/milestones', icon: Target, label: 'Goals & Milestones' },
    { to: '/manager/activity', icon: History, label: 'Activity Logs' },
  ]},
  { section: 'Personal', links: [
    { to: '/manager/settings', icon: Settings, label: 'Settings' },
    { to: '/manager/profile', icon: UserCircle, label: 'My Profile' },
  ]},
];

export default function ManagerLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleLogout() { logout(); navigate('/login', { replace: true }); }

  return (
    <div className="bg-[#F3F3F5] text-[#252533] font-jakarta min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="max-w-[1440px] mx-auto bg-white rounded-xl border border-[#ECECF1] shadow-sm min-h-screen flex overflow-hidden relative">
        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div className="fixed inset-0 bg-[#252533]/30 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Sidebar */}
        <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-[236px] shrink-0 bg-white border-r border-[#ECECF1] flex flex-col justify-between min-h-screen transform transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <div className="p-4 flex flex-col gap-5">
            {/* Brand */}
            <div className="flex items-center justify-between px-2 pt-1">
              <NavLink to="/manager/dashboard" className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-sm bg-[#F0ECFF] flex items-center justify-center shrink-0">
                  <div className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5">
                    <span className="rounded-[2px] bg-[#6554E8]" /><span className="rounded-[2px] bg-[#EB4D9B]" />
                    <span className="rounded-[2px] bg-[#F4A340]" /><span className="rounded-[2px] bg-[#20A77A]" />
                  </div>
                </div>
                <span className="font-jakarta font-semibold text-[18px] text-[#252533] tracking-tight">Visual Tech</span>
              </NavLink>
              <button onClick={() => setSidebarOpen(false)} aria-label="Toggle navigation" className="p-1.5 rounded-sm text-[#6E6E7A] hover:bg-[#F9F9FB] lg:hidden"><X size={16} /></button>
              <span className="hidden lg:inline-flex p-1.5 rounded-sm text-[#6E6E7A]"><PanelLeft size={16} /></span>
            </div>

            {/* Nav */}
            <nav className="flex flex-col gap-5" aria-label="Primary Navigation">
              {navGroups.map(({ section, links }, gi) => (
                <div key={gi} className="flex flex-col gap-1">
                  {section && <span className="px-3 pb-1 font-jakarta text-[11px] font-medium text-[#6E6E7A] uppercase tracking-wider">{section}</span>}
                  {links.map(({ to, icon: Icon, label, badge }) => (
                    <NavLink
                      key={to}
                      to={to}
                      className={({ isActive }) =>
                        `flex items-center ${badge ? 'justify-between' : 'gap-3'} px-3 py-2 rounded-md font-jakarta text-[13px] font-semibold transition-colors duration-120 ${
                          isActive ? 'bg-[#F0ECFF] text-[#6554E8]' : 'text-[#6E6E7A] hover:bg-[#F9F9FB] hover:text-[#252533]'
                        }`
                      }
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={16} className="shrink-0" />
                        <span>{label}</span>
                      </span>
                      {badge && <span className="px-1.5 py-0.5 rounded-full bg-[#FDECF4] text-[#9D1D5D] font-jakarta text-[11px] font-medium tabular-nums">{badge}</span>}
                    </NavLink>
                  ))}
                </div>
              ))}
            </nav>
          </div>

          {/* Bottom */}
          <div className="p-4 border-t border-[#ECECF1] flex flex-col gap-1">
            <button onClick={() => {}} className="flex items-center gap-3 px-3 py-2 rounded-md text-[#6E6E7A] hover:bg-[#F9F9FB] hover:text-[#252533] font-jakarta text-[13px] font-semibold transition-colors w-full text-left">
              <LifeBuoy size={16} className="shrink-0" /><span>Help & Support</span>
            </button>
            <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2 rounded-md text-[#E45B65] hover:bg-[#FDECEE] font-jakarta text-[13px] font-semibold transition-colors w-full text-left">
              <LogOut size={16} className="shrink-0" /><span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 flex flex-col min-w-0 bg-white">
          {/* Header */}
          <header className="px-4 sm:px-6 py-3.5 border-b border-[#ECECF1] flex flex-wrap items-center justify-between gap-3 bg-white">
            <div className="flex items-center gap-3 min-w-0">
              <button onClick={() => setSidebarOpen(true)} aria-label="Open menu" className="p-2 rounded-md border border-[#ECECF1] text-[#6E6E7A] hover:bg-[#F9F9FB] lg:hidden"><Menu size={16} /></button>
              <div className="w-9 h-9 rounded-md bg-[#6554E8] text-white flex items-center justify-center shrink-0"><Layers size={16} /></div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-jakarta font-semibold text-[15px] text-[#252533]">All Managed Projects</span>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#E8F8F2] text-[#136F50] font-jakarta text-[11px] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#20A77A]" /><span>On Track</span>
                  </span>
                </div>
                <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-jakarta text-xs text-[#6E6E7A]">
                  <span>Visual Tech</span><ChevronRight size={12} /><span className="text-[#252533] font-medium">Project Overview</span>
                </nav>
              </div>
            </div>
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="relative hidden md:block">
                <Search size={14} className="text-[#6E6E7A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input type="search" placeholder="Search tasks, projects..." className="pl-8 pr-3 py-1.5 w-48 lg:w-56 rounded-full border border-[#ECECF1] bg-[#F9F9FB] font-jakarta text-xs text-[#252533] placeholder:text-[#6E6E7A] focus:border-[#6554E8] focus:bg-white focus:ring-0 focus:outline-none" />
              </div>
              <div className="relative">
                <button aria-label="Notifications" className="relative p-2 rounded-full border border-[#ECECF1] bg-white text-[#6E6E7A] hover:bg-[#F9F9FB]">
                  <Bell size={16} />
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#EB4D9B] text-white font-jakarta text-[11px] flex items-center justify-center tabular-nums">3</span>
                </button>
              </div>
              <button onClick={() => {}} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#6554E8] text-white hover:bg-[#4B3C8F] font-jakarta text-[13px] font-semibold transition-colors shrink-0">
                <Plus size={16} aria-hidden /><span className="hidden sm:inline">Add New Task</span>
              </button>
              <button className="flex items-center gap-2 rounded-full p-0.5 hover:bg-[#F9F9FB]">
                <img src={user?.profile_image} alt={user?.full_name} className="w-8 h-8 rounded-full object-cover border border-[#ECECF1]" />
                <ChevronDown size={14} className="text-[#6E6E7A] hidden sm:block" />
              </button>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 flex flex-col gap-6 bg-white">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
