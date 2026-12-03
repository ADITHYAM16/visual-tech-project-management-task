import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { CheckCircle2, XCircle, AlertCircle, ListTodo, MoreHorizontal, ArrowRight } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { MOCK_TASKS, MOCK_PROJECTS } from '../../utils/constants';
import StatusBadge from '../../components/common/StatusBadge';

const kpis = [
  { label: 'Completed Tasks', value: 12, icon: CheckCircle2, bg: 'bg-[#E8F8F2]', iconColor: 'text-[#20A77A]', delta: '+3 this week' },
  { label: 'Incomplete Tasks', value: 10, icon: XCircle, bg: 'bg-[#FDECF4]', iconColor: 'text-[#EB4D9B]', delta: '4 in review' },
  { label: 'Overdue Tasks', value: 2, icon: AlertCircle, bg: 'bg-[#FDECEE]', iconColor: 'text-[#E45B65]', delta: 'Needs attention' },
  { label: 'Total Tasks', value: 24, icon: ListTodo, bg: 'bg-[#F0ECFF]', iconColor: 'text-[#6554E8]', delta: 'Across 5 projects' },
];

const incompleteByProject = [
  { project: 'Auth Core', incomplete: 4 },
  { project: 'Payment v3', incomplete: 3 },
  { project: 'Telemetry', incomplete: 2 },
  { project: 'GraphQL', incomplete: 0 },
  { project: 'CI/CD', incomplete: 1 },
];

const completionOverTime = [
  { week: 'W1', completed: 3 }, { week: 'W2', completed: 5 }, { week: 'W3', completed: 4 },
  { week: 'W4', completed: 7 }, { week: 'W5', completed: 6 }, { week: 'W6', completed: 9 },
];

const taskCompletion = [
  { name: 'Completed', value: 12 }, { name: 'In Progress', value: 8 },
  { name: 'Pending', value: 2 }, { name: 'Overdue', value: 2 },
];
const PIE_COLORS = ['#6554E8', '#EB4D9B', '#F4A340', '#E45B65'];

const upcomingByDev = [
  { dev: 'Riya Menon', tasks: 5 }, { dev: 'Karan Patel', tasks: 4 },
  { dev: 'Priya Nair', tasks: 3 }, { dev: 'Arjun S.', tasks: 2 },
];

const projectHealth = MOCK_PROJECTS.map(p => ({
  name: p.name, progress: p.progress, status: p.status, deadline: p.deadline,
}));

export default function ManagerDashboard() {
  const { user } = useAuth();

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-jakarta font-bold text-2xl text-[#252533]">Welcome back, {user?.full_name?.split(' ')[0]}!</h1>
          <p className="font-jakarta text-sm text-[#6E6E7A] mt-1">Here's your project management overview.</p>
        </div>
        <Link to="/manager/assignments" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#6554E8] text-white font-jakarta text-sm font-semibold hover:bg-[#4B3C8F] transition-colors">
          + Assign Task
        </Link>
      </div>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map(({ label, value, icon: Icon, bg, iconColor, delta }) => (
          <article key={label} className={`${bg} rounded-xl p-5 flex flex-col gap-3`}>
            <div className="flex items-center justify-between">
              <Icon size={20} className={iconColor} />
              <button className="text-[#6E6E7A] hover:text-[#252533]"><MoreHorizontal size={16} /></button>
            </div>
            <div>
              <p className="font-jakarta font-bold text-3xl text-[#252533] tabular-nums">{value}</p>
              <p className="font-jakarta text-xs text-[#6E6E7A] mt-0.5">{label}</p>
              <p className="font-jakarta text-[11px] text-[#6554E8] mt-0.5 font-medium">{delta}</p>
            </div>
          </article>
        ))}
      </section>

      {/* Charts row 1 */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Incomplete by Project – Pink Bar */}
        <article className="lg:col-span-7 bg-white rounded-xl border border-[#ECECF1] p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-jakarta font-semibold text-[#252533]">Incomplete Tasks by Project</h2>
              <p className="font-jakarta text-xs text-[#6E6E7A]">Open tasks per project</p>
            </div>
            <button className="text-[#6E6E7A] hover:text-[#252533]"><MoreHorizontal size={16} /></button>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={incompleteByProject} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ECECF1" />
              <XAxis dataKey="project" tick={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11, fill: '#6E6E7A' }} />
              <YAxis tick={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11, fill: '#6E6E7A' }} />
              <Tooltip contentStyle={{ fontFamily: 'Plus Jakarta Sans', fontSize: 12, borderRadius: 8, border: '1px solid #ECECF1' }} />
              <Bar dataKey="incomplete" fill="#EB4D9B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </article>

        {/* Task Completion – Purple Doughnut */}
        <article className="lg:col-span-5 bg-white rounded-xl border border-[#ECECF1] p-6 flex flex-col gap-4">
          <div>
            <h2 className="font-jakarta font-semibold text-[#252533]">Task Completion Status</h2>
            <p className="font-jakarta text-xs text-[#6E6E7A]">Current sprint breakdown</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={taskCompletion} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={3}>
                {taskCompletion.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ fontFamily: 'Plus Jakarta Sans', fontSize: 12, borderRadius: 8, border: '1px solid #ECECF1' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 justify-center">
            {taskCompletion.map(({ name }, i) => (
              <div key={name} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: PIE_COLORS[i] }} />
                <span className="font-jakarta text-xs text-[#6E6E7A]">{name}</span>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* Charts row 2 */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Upcoming by Developer – Horizontal Bar */}
        <article className="lg:col-span-5 bg-white rounded-xl border border-[#ECECF1] p-6 flex flex-col gap-4">
          <div>
            <h2 className="font-jakarta font-semibold text-[#252533]">Upcoming Tasks by Developer</h2>
            <p className="font-jakarta text-xs text-[#6E6E7A]">Workload distribution</p>
          </div>
          <div className="flex flex-col gap-3 pt-2">
            {upcomingByDev.map(({ dev, tasks }) => (
              <div key={dev} className="flex items-center gap-3">
                <span className="font-jakarta text-xs text-[#252533] w-24 shrink-0 truncate">{dev}</span>
                <div className="flex-1 h-3 rounded-full bg-[#F0ECFF] overflow-hidden">
                  <div className="h-full rounded-full bg-[#6554E8] transition-all duration-500" style={{ width: `${(tasks / 5) * 100}%` }} />
                </div>
                <span className="font-jakarta text-xs font-semibold text-[#6554E8] tabular-nums w-6 text-right">{tasks}</span>
              </div>
            ))}
          </div>
        </article>

        {/* Task Completion Over Time – Purple Area */}
        <article className="lg:col-span-7 bg-white rounded-xl border border-[#ECECF1] p-6 flex flex-col gap-4">
          <div>
            <h2 className="font-jakarta font-semibold text-[#252533]">Task Completion Over Time</h2>
            <p className="font-jakarta text-xs text-[#6E6E7A]">Weekly completed tasks trend</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={completionOverTime} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6554E8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6554E8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ECECF1" />
              <XAxis dataKey="week" tick={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11, fill: '#6E6E7A' }} />
              <YAxis tick={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11, fill: '#6E6E7A' }} />
              <Tooltip contentStyle={{ fontFamily: 'Plus Jakarta Sans', fontSize: 12, borderRadius: 8, border: '1px solid #ECECF1' }} />
              <Area type="monotone" dataKey="completed" stroke="#6554E8" strokeWidth={2} fill="url(#purpleGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </article>
      </section>

      {/* Bottom: Recent Tasks + Project Health */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 bg-white rounded-xl border border-[#ECECF1] flex flex-col">
          <div className="flex items-center justify-between p-5 border-b border-[#ECECF1]">
            <h2 className="font-jakarta font-semibold text-[#252533]">Recent Tasks</h2>
            <Link to="/manager/tasks" className="inline-flex items-center gap-1 font-jakarta text-xs font-semibold text-[#6554E8] hover:underline">View All <ArrowRight size={12} /></Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[#ECECF1] bg-[#F9F9FB]">
                  {['Task', 'Project', 'Priority', 'Status', 'Due'].map(h => (
                    <th key={h} className="py-3 px-4 font-jakarta text-xs font-semibold text-[#6E6E7A]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECECF1]">
                {MOCK_TASKS.slice(0, 5).map(t => (
                  <tr key={t.id} className="hover:bg-[#F9F9FB] transition-colors">
                    <td className="py-3 px-4 font-jakarta text-sm font-semibold text-[#252533]">{t.title}</td>
                    <td className="py-3 px-4 font-jakarta text-xs text-[#6E6E7A]">{t.project}</td>
                    <td className="py-3 px-4 font-jakarta text-xs font-semibold text-[#6554E8]">{t.priority}</td>
                    <td className="py-3 px-4"><StatusBadge status={t.status} /></td>
                    <td className="py-3 px-4 font-jakarta text-xs text-[#6E6E7A] tabular-nums">{t.due}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="xl:col-span-4 bg-white rounded-xl border border-[#ECECF1] flex flex-col">
          <div className="p-5 border-b border-[#ECECF1]">
            <h2 className="font-jakarta font-semibold text-[#252533]">Project Health</h2>
          </div>
          <div className="flex flex-col divide-y divide-[#ECECF1]">
            {projectHealth.slice(0, 4).map(({ name, progress, status, deadline }) => (
              <div key={name} className="p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-jakarta text-sm font-semibold text-[#252533] truncate">{name}</span>
                  <span className="font-jakarta text-[11px] font-semibold text-[#6554E8] tabular-nums shrink-0">{progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-[#F0ECFF] overflow-hidden">
                  <div className="h-full rounded-full bg-[#6554E8] transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-jakarta text-[11px] text-[#6E6E7A]">{status}</span>
                  <span className="font-jakarta text-[11px] text-[#6E6E7A]">{deadline}</span>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </>
  );
}
