import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { Users, FolderKanban, AppWindow, ShieldAlert, MoreHorizontal, CheckCircle2, XCircle, Clock, ArrowRight, TrendingUp } from 'lucide-react';
import { MOCK_USERS, MOCK_ACTIVITY } from '../../utils/constants';

const kpis = [
  { label: 'Active Users', value: '24', delta: '+3 this week', icon: Users, bg: 'bg-[#EAE4FF]', iconBg: 'bg-[#6D4AFE]' },
  { label: 'Pending Requests', value: '7', delta: '2 new today', icon: Clock, bg: 'bg-[#FEF3C7]', iconBg: 'bg-[#F59E0B]' },
  { label: 'Connected Apps', value: '12', delta: 'All healthy', icon: AppWindow, bg: 'bg-[#DCFCE7]', iconBg: 'bg-[#16A34A]' },
  { label: 'Security Alerts', value: '2', delta: 'Needs review', icon: ShieldAlert, bg: 'bg-[#FEE2E2]', iconBg: 'bg-[#DC2626]' },
];

const accessData = [
  { day: 'Mon', logins: 18 }, { day: 'Tue', logins: 24 }, { day: 'Wed', logins: 31 },
  { day: 'Thu', logins: 22 }, { day: 'Fri', logins: 28 }, { day: 'Sat', logins: 10 }, { day: 'Sun', logins: 8 },
];
const maxLogins = Math.max(...accessData.map(d => d.logins));

const approvals = [
  { id: 1, user: 'Karan Patel', request: 'Role change → System Admin', time: '10 min ago', avatar: 'KP' },
  { id: 2, user: 'Priya Nair', request: 'Account reactivation', time: '1 hr ago', avatar: 'PN' },
  { id: 3, user: 'Siddharth V.', request: 'New user registration', time: '3 hr ago', avatar: 'SV' },
];

const roleColors = {
  'Super Admin': 'bg-[#EAE4FF] text-[#4B3C8F]',
  'System Admin': 'bg-[#DCFCE7] text-[#14532D]',
  'Project Manager': 'bg-[#FEF3C7] text-[#78350F]',
  Developer: 'bg-[#EBF4FE] text-[#1E40AF]',
};

export default function AdminDashboard() {
  const { user } = useAuth();
  const [approvalStates, setApprovalStates] = useState({});

  function handleApproval(id, action) {
    setApprovalStates(s => ({ ...s, [id]: action }));
  }

  return (
    <>
      {/* Page title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-jakarta font-bold text-2xl text-[#1C1A23]">Admin Console</h1>
          <p className="font-jakarta text-sm text-[#484554] mt-1">Visual Tech · System Administration</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1E1844] text-white font-jakarta text-sm font-semibold">
          <span className="w-2 h-2 rounded-full bg-[#6D4AFE] animate-pulse" />
          <span>System Online</span>
        </div>
      </div>

      {/* KPI Cards */}
      <section aria-label="Key metrics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map(({ label, value, delta, icon: Icon, bg, iconBg }) => (
          <article key={label} className={`${bg} rounded-xl p-5 flex flex-col gap-4 adm-soft-card-shadow`}>
            <div className="flex items-center justify-between">
              <span className={`w-10 h-10 rounded-lg ${iconBg} flex items-center justify-center`}>
                <Icon size={18} className="text-white" />
              </span>
              <button aria-label={`${label} options`} className="text-[#484554] hover:text-[#1C1A23]">
                <MoreHorizontal size={16} />
              </button>
            </div>
            <div>
              <p className="font-jakarta text-3xl font-bold text-[#1C1A23] tabular-nums">{value}</p>
              <p className="font-jakarta text-xs text-[#484554] mt-1">{label}</p>
              <p className="font-jakarta text-[11px] text-[#6D4AFE] mt-0.5 font-medium">{delta}</p>
            </div>
          </article>
        ))}
      </section>

      {/* Middle row: Profile + Access Activity + API Quota */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Admin Profile Card */}
        <article className="lg:col-span-3 bg-[#1E1844] rounded-xl p-6 flex flex-col items-center gap-4 adm-soft-card-shadow text-center">
          <div className="relative">
            <img src={user?.profile_image} alt={user?.full_name} className="w-20 h-20 rounded-full object-cover border-4 border-[#6D4AFE]" />
            <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-[#16A34A] border-2 border-[#1E1844]" />
          </div>
          <div>
            <p className="font-jakarta font-bold text-white text-lg">{user?.full_name}</p>
            <p className="font-jakarta text-xs text-white/60 mt-0.5">Super Admin</p>
            <p className="font-jakarta text-xs text-white/40 mt-0.5">{user?.employee_id}</p>
          </div>
          <div className="w-full grid grid-cols-2 gap-2 mt-2">
            {[['Projects', '5'], ['Users', '24']].map(([k, v]) => (
              <div key={k} className="bg-white/10 rounded-lg p-2 text-center">
                <p className="font-jakarta font-bold text-white text-lg tabular-nums">{v}</p>
                <p className="font-jakarta text-[11px] text-white/60">{k}</p>
              </div>
            ))}
          </div>
          <div className="w-full bg-white/10 rounded-lg px-3 py-2 flex items-center justify-between">
            <span className="font-jakarta text-xs text-white/60">Security Score</span>
            <span className="font-jakarta text-sm font-bold text-[#A78BFA]">94 / 100</span>
          </div>
        </article>

        {/* Access Activity Chart */}
        <article className="lg:col-span-5 bg-white rounded-xl p-6 adm-soft-card-shadow flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-jakarta font-semibold text-[#1C1A23]">Access Activity</h2>
              <p className="font-jakarta text-xs text-[#484554]">Daily login events this week</p>
            </div>
            <TrendingUp size={16} className="text-[#6D4AFE]" />
          </div>
          <div className="flex items-end gap-3 h-36 pt-2">
            {accessData.map(({ day, logins }) => (
              <div key={day} className="flex-1 flex flex-col items-center gap-1.5">
                <div className="w-full rounded-t-md adm-striped-track relative overflow-hidden" style={{ height: `${(logins / maxLogins) * 100}%`, minHeight: '8px' }}>
                  <div className="absolute inset-0 bg-[#6D4AFE]/30 rounded-t-md" />
                </div>
                <span className="font-jakarta text-[11px] text-[#484554]">{day}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-[#DCD6E8]">
            <span className="font-jakarta text-xs text-[#484554]">Peak: Wednesday (31 logins)</span>
            <span className="font-jakarta text-xs font-semibold text-[#6D4AFE]">↑ 12% vs last week</span>
          </div>
        </article>

        {/* API & Sync Quota */}
        <article className="lg:col-span-4 bg-white rounded-xl p-6 adm-soft-card-shadow flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-jakarta font-semibold text-[#1C1A23]">API & Sync Quota</h2>
            <button className="text-[#484554] hover:text-[#1C1A23]"><MoreHorizontal size={16} /></button>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { label: 'API Calls', used: 8420, total: 10000, color: '#6D4AFE' },
              { label: 'Data Sync', used: 3.2, total: 5, unit: 'GB', color: '#EB4D9B' },
              { label: 'Webhooks', used: 142, total: 200, color: '#20A77A' },
            ].map(({ label, used, total, unit = '', color }) => {
              const pct = Math.round((used / total) * 100);
              return (
                <div key={label} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-jakarta text-xs font-medium text-[#1C1A23]">{label}</span>
                    <span className="font-jakarta text-xs text-[#484554] tabular-nums">{used}{unit} / {total}{unit}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F1ECF8] overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: color }} />
                  </div>
                  <span className="font-jakarta text-[11px] text-[#484554] tabular-nums">{pct}% used</span>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      {/* Bottom row: User Directory + Approvals */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* User & Role Directory */}
        <div className="xl:col-span-8 bg-white rounded-xl adm-soft-card-shadow flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-[#DCD6E8]">
            <div>
              <h2 className="font-jakarta font-semibold text-[#1C1A23]">User & Role Directory</h2>
              <p className="font-jakarta text-xs text-[#484554]">All registered Visual Tech accounts</p>
            </div>
            <Link to="/admin/users" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EAE4FF] text-[#4B3C8F] font-jakarta text-xs font-semibold hover:bg-[#6D4AFE] hover:text-white transition-colors">
              <span>Manage Users</span><ArrowRight size={14} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[#DCD6E8] bg-[#F7F1FE]">
                  {['Member', 'Email', 'Role', '2FA', 'Last Active', 'Actions'].map((h, i) => (
                    <th key={h} className={`py-3 px-4 font-jakarta text-xs font-semibold text-[#484554] ${i === 5 ? 'text-right' : ''}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD6E8]">
                {MOCK_USERS.map(({ id, name, email, role, twoFA, lastActive, profile_image }) => (
                  <tr key={id} className="hover:bg-[#F7F1FE]/50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <img src={profile_image} alt={name} className="w-8 h-8 rounded-full object-cover shrink-0" />
                        <span className="font-jakarta text-sm font-semibold text-[#1C1A23]">{name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-jakarta text-xs text-[#484554]">{email}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full font-jakarta text-[11px] font-semibold ${roleColors[role] || 'bg-gray-100 text-gray-700'}`}>{role}</span>
                    </td>
                    <td className="py-3 px-4">
                      {twoFA
                        ? <CheckCircle2 size={16} className="text-[#16A34A]" />
                        : <XCircle size={16} className="text-[#DC2626]" />}
                    </td>
                    <td className="py-3 px-4 font-jakarta text-xs text-[#484554]">{lastActive}</td>
                    <td className="py-3 px-4 text-right">
                      <Link to="/admin/users" className="font-jakarta text-xs font-semibold text-[#6D4AFE] hover:underline">Edit</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Admin Approvals */}
        <aside className="xl:col-span-4 bg-white rounded-xl adm-soft-card-shadow flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-[#DCD6E8]">
            <div>
              <h2 className="font-jakarta font-semibold text-[#1C1A23]">Admin Approvals</h2>
              <p className="font-jakarta text-xs text-[#484554]">Pending review actions</p>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#FEE2E2] text-[#DC2626] font-jakarta text-xs font-semibold tabular-nums">{approvals.length}</span>
          </div>
          <div className="flex flex-col divide-y divide-[#DCD6E8] flex-1">
            {approvals.map(({ id, user: u, request, time, avatar }) => {
              const state = approvalStates[id];
              return (
                <div key={id} className="p-4 flex flex-col gap-2.5">
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-full bg-[#EAE4FF] text-[#4B3C8F] font-jakarta text-xs font-bold flex items-center justify-center shrink-0">{avatar}</span>
                    <div className="min-w-0">
                      <p className="font-jakarta text-sm font-semibold text-[#1C1A23]">{u}</p>
                      <p className="font-jakarta text-xs text-[#484554]">{request}</p>
                      <p className="font-jakarta text-[11px] text-[#6D4AFE] mt-0.5">{time}</p>
                    </div>
                  </div>
                  {state ? (
                    <span className={`font-jakarta text-xs font-semibold px-2.5 py-1 rounded-full ${state === 'approved' ? 'bg-[#DCFCE7] text-[#14532D]' : 'bg-[#FEE2E2] text-[#DC2626]'}`}>
                      {state === 'approved' ? '✓ Approved' : '✗ Rejected'}
                    </span>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={() => handleApproval(id, 'approved')} className="flex-1 py-1.5 rounded-lg bg-[#DCFCE7] text-[#14532D] font-jakarta text-xs font-semibold hover:bg-[#16A34A] hover:text-white transition-colors">Approve</button>
                      <button onClick={() => handleApproval(id, 'rejected')} className="flex-1 py-1.5 rounded-lg bg-[#FEE2E2] text-[#DC2626] font-jakarta text-xs font-semibold hover:bg-[#DC2626] hover:text-white transition-colors">Reject</button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      </section>

      {/* Recent Activity */}
      <section className="bg-white rounded-xl adm-soft-card-shadow p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-jakarta font-semibold text-[#1C1A23]">Recent Activity</h2>
          <Link to="/admin/activity" className="font-jakarta text-xs font-semibold text-[#6D4AFE] hover:underline flex items-center gap-1">View All <ArrowRight size={12} /></Link>
        </div>
        <div className="flex flex-col gap-3">
          {MOCK_ACTIVITY.slice(0, 4).map(({ id, user: u, action, entity, time }) => (
            <div key={id} className="flex items-center gap-3 p-3 rounded-lg bg-[#F7F1FE]">
              <span className="w-8 h-8 rounded-full bg-[#EAE4FF] text-[#4B3C8F] font-jakarta text-xs font-bold flex items-center justify-center shrink-0">
                {u.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-jakarta text-sm text-[#1C1A23]"><span className="font-semibold">{u}</span> {action} — <span className="text-[#6D4AFE]">{entity}</span></p>
              </div>
              <span className="font-jakarta text-[11px] text-[#484554] shrink-0">{time}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
