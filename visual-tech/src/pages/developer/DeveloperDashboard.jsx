import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ClipboardList, Clock, CheckCircle2, AlertCircle, MoreHorizontal, ArrowRight, Hourglass, Calendar } from 'lucide-react';

const kpiCards = [
  { label: 'Assigned Tasks', value: '24 tasks', sub: '+4 this sprint', icon: ClipboardList, bg: 'bg-[#D8EFB7]', text: 'text-[#073B3B]', bars: ['h-4','h-7','h-10','h-6'] },
  { label: 'In Progress', value: '08 tasks', sub: '3 due this week', icon: Clock, bg: 'bg-[#A9DDD6]', text: 'text-[#073B3B]', bars: ['h-5','h-8','h-6','h-4'] },
  { label: 'Completed Tasks', value: '12 tasks', sub: '+18% velocity', icon: CheckCircle2, bg: 'bg-[#F2BFC8]', text: 'text-[#073B3B]', bars: ['h-6','h-9','h-7','h-5'] },
  { label: 'Overdue Tasks', value: '02 tasks', sub: 'Needs attention', icon: AlertCircle, bg: 'bg-[#C9C9EF]', text: 'text-[#073B3B]', bars: ['h-4','h-5','h-8','h-3'] },
];

const upcomingTasks = [
  { title: 'Refactor OAuth2 token refresh', project: 'Auth Core Migration', priority: 'High', priorityColor: 'text-[#B3261E]', status: 'In Progress', statusBg: 'bg-[#A9DDD6]', due: 'Dec 04, 2026' },
  { title: 'Idempotent webhook retry queue', project: 'Payment Gateway v3', priority: 'High', priorityColor: 'text-[#B3261E]', status: 'Overdue', statusBg: 'bg-[#F2BFC8]', due: 'Dec 01, 2026' },
  { title: 'Add WebSocket reconnect backoff', project: 'Realtime Telemetry UI', priority: 'Medium', priorityColor: 'text-[#8C5A00]', status: 'Pending', statusBg: 'bg-[#C9C9EF]', due: 'Dec 06, 2026' },
  { title: 'Schema stitching unit tests', project: 'GraphQL Federation', priority: 'Low', priorityColor: 'text-[#1F6E4A]', status: 'Completed', statusBg: 'bg-[#D8EFB7]', due: 'Dec 03, 2026' },
];

const deadlines = [
  { title: 'Refactor OAuth2 token refresh', sub: 'Auth Core Migration · Dec 04', badge: '2 days left', badgeBg: 'bg-[#F2BFC8]' },
  { title: 'Add WebSocket reconnect backoff', sub: 'Realtime Telemetry UI · Dec 06', badge: '4 days left', badgeBg: 'bg-[#A9DDD6]' },
  { title: 'Docker layer cache optimization', sub: 'CI/CD Pipeline Runner · Dec 09', badge: '7 days left', badgeBg: 'bg-[#C9C9EF]' },
  { title: 'Stripe v3 payout audit log', sub: 'Payment Gateway v3 · Dec 12', badge: '10 days left', badgeBg: 'bg-[#D8EFB7]' },
];

const barData = [
  { day: 'Mon', pct: 50, hatch: 'hatch-lavender' },
  { day: 'Tue', pct: 67, hatch: 'hatch-pink' },
  { day: 'Wed', pct: 85, hatch: 'hatch-green', active: true },
  { day: 'Thu', pct: 67, hatch: 'hatch-aqua' },
  { day: 'Fri', pct: 50, hatch: 'hatch-pink' },
  { day: 'Sat', pct: 33, hatch: 'hatch-lavender' },
  { day: 'Sun', pct: 18, hatch: 'hatch-aqua' },
];

const barTips = { Mon: '3 Tasks', Tue: '4 Tasks', Wed: '5 Tasks', Thu: '4 Tasks', Fri: '3 Tasks', Sat: '2 Tasks', Sun: '1 Task' };
const barDates = { Mon: 'Mon, Dec 2', Tue: 'Tue, Dec 3', Wed: 'Wed, Dec 4', Thu: 'Thu, Dec 5', Fri: 'Fri, Dec 6', Sat: 'Sat, Dec 7', Sun: 'Sun, Dec 8' };

export default function DeveloperDashboard() {
  const { user } = useAuth();
  const [tooltip, setTooltip] = useState({ day: 'Wed, Dec 4', val: '5 Tasks' });

  return (
    <>
      {/* Page title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-wix font-bold text-[28px] text-[#183B3B]">Welcome back, {user?.full_name?.split(' ')[0]}!</h1>
          <p className="font-instrument text-sm text-[#516261] mt-1">Here's your development workspace overview.</p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white text-[#183B3B] border border-[#D4E6E5] font-instrument text-xs font-semibold hover:bg-[#E2F4F3] transition-colors">
          <Calendar size={16} className="text-[#516261]" />
          <span>Dec 2 – Dec 8, 2026</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#516261]"><path d="m6 9 6 6 6-6"/></svg>
        </button>
      </div>

      {/* KPI Cards */}
      <section aria-label="Task statistics" className="bg-white rounded-xl border border-[#D4E6E5] p-5 dev-card-shadow">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
          {kpiCards.map(({ label, value, sub, icon: Icon, bg, bars }) => (
            <article key={label} className={`${bg} rounded-xl p-5 flex flex-col justify-between gap-4 transition-transform duration-150 hover:-translate-y-0.5`}>
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-full bg-[#073B3B]/10 inline-flex items-center justify-center text-[#073B3B]"><Icon size={16} /></span>
                <button aria-label={`${label} options`} className="text-[#073B3B]/70 hover:text-[#073B3B]"><MoreHorizontal size={16} /></button>
              </div>
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="font-instrument text-xs text-[#073B3B]/80 mb-1">{label}</p>
                  <p className="font-wix font-bold text-[32px] text-[#073B3B] tabular-nums leading-none">{value}</p>
                  <p className="font-instrument text-[11px] text-[#073B3B]/80 mt-1">{sub}</p>
                </div>
                <div className="flex items-end gap-1 h-10" aria-hidden>
                  {bars.map((h, i) => <span key={i} className={`w-1.5 ${h} rounded-full bg-[#073B3B]/${i === 2 ? '100' : i === 1 ? '40' : '25'}`} style={{ opacity: i === 2 ? 1 : i === 1 ? 0.4 : 0.25 }} />)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Charts */}
      <section aria-label="Analytics charts" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Doughnut */}
        <article className="lg:col-span-5 bg-white rounded-xl border border-[#D4E6E5] p-6 dev-card-shadow flex flex-col justify-between gap-5">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="font-wix font-semibold text-xl text-[#183B3B]">My Task Distribution</h2>
              <p className="font-instrument text-xs text-[#516261]">Current sprint status breakdown</p>
            </div>
            <button aria-label="Chart options" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#EAF5F2] text-[#183B3B] border border-[#D4E6E5] hover:bg-[#E2F4F3]"><MoreHorizontal size={16} /></button>
          </header>
          <div className="relative flex items-center justify-center py-2">
            <svg viewBox="0 0 220 220" className="w-52 h-52" role="img" aria-label="Task distribution doughnut chart">
              <circle cx="110" cy="110" r="76" fill="none" stroke="#EAF5F2" strokeWidth="26" />
              <circle cx="110" cy="110" r="76" fill="none" stroke="#D8EFB7" strokeWidth="26" strokeDasharray="238.76 477.52" strokeDashoffset="0" transform="rotate(-90 110 110)" />
              <circle cx="110" cy="110" r="76" fill="none" stroke="#A9DDD6" strokeWidth="26" strokeDasharray="159.17 477.52" strokeDashoffset="-238.76" transform="rotate(-90 110 110)" />
              <circle cx="110" cy="110" r="76" fill="none" stroke="#C9C9EF" strokeWidth="26" strokeDasharray="39.79 477.52" strokeDashoffset="-397.93" transform="rotate(-90 110 110)" />
              <circle cx="110" cy="110" r="76" fill="none" stroke="#F2BFC8" strokeWidth="26" strokeDasharray="39.79 477.52" strokeDashoffset="-437.72" transform="rotate(-90 110 110)" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="font-instrument text-xs text-[#516261]">Total</span>
              <span className="font-wix font-bold text-[32px] text-[#183B3B] tabular-nums">24</span>
            </div>
            <span className="absolute top-3 right-6 px-2.5 py-1 rounded-full bg-white border border-[#D4E6E5] shadow-sm font-instrument text-[11px] font-semibold text-[#183B3B] tabular-nums">50%</span>
            <span className="absolute bottom-4 left-6 px-2.5 py-1 rounded-full bg-white border border-[#D4E6E5] shadow-sm font-instrument text-[11px] font-semibold text-[#183B3B] tabular-nums">33%</span>
            <span className="absolute top-6 left-6 px-2.5 py-1 rounded-full bg-white border border-[#D4E6E5] shadow-sm font-instrument text-[11px] font-semibold text-[#183B3B] tabular-nums">17%</span>
          </div>
          <footer className="flex flex-wrap items-center justify-center gap-4 pt-2 border-t border-[#D4E6E5]">
            {[['#C9C9EF','Pending (2)'],['#A9DDD6','In Progress (8)'],['#D8EFB7','Completed (12)'],['#F2BFC8','Overdue (2)']].map(([color, label]) => (
              <div key={label} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
                <span className="font-instrument text-xs text-[#516261]">{label}</span>
              </div>
            ))}
          </footer>
        </article>

        {/* Bar Chart */}
        <article className="lg:col-span-7 bg-white rounded-xl border border-[#D4E6E5] p-6 dev-card-shadow flex flex-col justify-between gap-5">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="font-wix font-semibold text-xl text-[#183B3B]">Weekly Productivity</h2>
              <p className="font-instrument text-xs text-[#516261]">Tasks completed per day (Mon – Sun)</p>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-[#073B3B] text-white shadow-sm">
              <p className="font-instrument text-[11px] text-white/80">{tooltip.day}</p>
              <p className="font-instrument text-sm font-semibold tabular-nums">{tooltip.val}</p>
            </div>
          </header>
          <div className="flex items-end gap-4 pt-4">
            <div className="flex flex-col justify-between h-48 pb-6 text-right font-instrument text-[11px] text-[#516261] tabular-nums">
              <span>6</span><span>4</span><span>2</span><span>0</span>
            </div>
            <div className="flex-1 grid grid-cols-7 gap-3 sm:gap-5 items-end h-48">
              {barData.map(({ day, pct, hatch, active }) => (
                <button
                  key={day}
                  type="button"
                  onMouseEnter={() => setTooltip({ day: barDates[day], val: barTips[day] })}
                  className="group flex flex-col items-center gap-2 h-full justify-end focus:outline-none"
                >
                  <div className="w-full max-w-[44px] h-40 rounded-full bg-[#EAF5F2] p-1 flex items-end justify-center">
                    <div
                      className={`w-full rounded-full ${hatch} ${active ? 'ring-2 ring-[#073B3B]/20' : ''} transition-transform duration-150 group-hover:scale-y-105 origin-bottom`}
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className={`font-instrument text-xs ${active ? 'font-semibold text-[#073B3B]' : 'text-[#516261]'}`}>{day}</span>
                </button>
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* Bottom: Tasks + Deadlines */}
      <section aria-label="Upcoming tasks and deadlines" className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Tasks Table */}
        <div className="xl:col-span-8 bg-white rounded-xl border border-[#D4E6E5] p-6 dev-card-shadow flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-wix font-semibold text-xl text-[#183B3B]">Upcoming Tasks</h2>
              <p className="font-instrument text-xs text-[#516261]">Your highest-priority deliverables this week</p>
            </div>
            <Link to="/developer/tasks" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D8F0E8] text-[#073B3B] font-instrument text-xs font-semibold hover:bg-[#E2F4F3] transition-colors">
              <span>View All Tasks</span><ArrowRight size={16} />
            </Link>
          </div>
          <div className="w-full overflow-x-auto rounded-lg border border-[#D4E6E5]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#D4E6E5] bg-[#EAF5F2]">
                  {['Task Title','Project Name','Priority','Status','Due Date','Action'].map((h, i) => (
                    <th key={h} scope="col" className={`py-3 px-4 font-instrument text-xs font-semibold text-[#516261] ${i === 5 ? 'text-right' : ''}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4E6E5]">
                {upcomingTasks.map(({ title, project, priority, priorityColor, status, statusBg, due }) => (
                  <tr key={title} className="hover:bg-[#EAF5F2]/50 transition-colors duration-150">
                    <td className="py-3.5 px-4 font-instrument text-sm font-semibold text-[#183B3B]">{title}</td>
                    <td className="py-3.5 px-4 font-instrument text-xs text-[#516261]">{project}</td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1.5 font-instrument text-xs font-semibold ${priorityColor}`}>
                        <span className="w-2 h-2 rounded-full" style={{ background: 'currentColor' }} />{priority}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full ${statusBg} font-instrument text-xs font-semibold text-[#073B3B]`}>{status}</span>
                    </td>
                    <td className="py-3.5 px-4 font-instrument text-xs text-[#516261] tabular-nums">{due}</td>
                    <td className="py-3.5 px-4 text-right">
                      <Link to="/developer/tasks" className="inline-flex items-center justify-center px-3 py-1.5 rounded-full bg-[#EAF5F2] text-[#073B3B] border border-[#D4E6E5] font-instrument text-[11px] font-semibold hover:bg-[#E2F4F3]">Open</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Deadlines */}
        <aside className="xl:col-span-4 bg-white rounded-xl border border-[#D4E6E5] p-6 dev-card-shadow flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-wix font-semibold text-xl text-[#183B3B]">Upcoming Deadlines</h2>
            <span className="w-8 h-8 rounded-full bg-[#D8F0E8] text-[#073B3B] inline-flex items-center justify-center"><Hourglass size={16} /></span>
          </div>
          <div className="flex flex-col gap-3">
            {deadlines.map(({ title, sub, badge, badgeBg }) => (
              <div key={title} className="p-3.5 rounded-lg bg-[#EAF5F2] border border-[#D4E6E5] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-instrument text-sm font-semibold text-[#183B3B] truncate">{title}</p>
                  <p className="font-instrument text-xs text-[#516261] truncate">{sub}</p>
                </div>
                <span className={`shrink-0 px-2.5 py-1 rounded-full ${badgeBg} text-[#073B3B] font-instrument text-[11px] font-semibold tabular-nums`}>{badge}</span>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </>
  );
}
