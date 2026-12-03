import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { MOCK_PROJECTS, MOCK_TASKS, MOCK_USERS } from '../../utils/constants';

const projectStatusData = [
  { name: 'In Progress', value: MOCK_PROJECTS.filter(p => p.status === 'In Progress').length },
  { name: 'Planning', value: MOCK_PROJECTS.filter(p => p.status === 'Planning').length },
  { name: 'Completed', value: MOCK_PROJECTS.filter(p => p.status === 'Completed').length },
];

const taskStatusData = [
  { name: 'Pending', value: MOCK_TASKS.filter(t => t.status === 'Pending').length },
  { name: 'In Progress', value: MOCK_TASKS.filter(t => t.status === 'In Progress').length },
  { name: 'In Review', value: MOCK_TASKS.filter(t => t.status === 'In Review').length },
  { name: 'Completed', value: MOCK_TASKS.filter(t => t.status === 'Completed').length },
  { name: 'Overdue', value: MOCK_TASKS.filter(t => t.status === 'Overdue').length },
];

const userRoleData = MOCK_USERS.reduce((acc, u) => {
  const found = acc.find(a => a.name === u.role);
  if (found) found.value++;
  else acc.push({ name: u.role, value: 1 });
  return acc;
}, []);

const PIE_COLORS = ['#6D4AFE', '#EB4D9B', '#20A77A', '#F59E0B', '#DC2626'];

const kpis = [
  { label: 'Total Users', value: MOCK_USERS.length },
  { label: 'Total Projects', value: MOCK_PROJECTS.length },
  { label: 'Total Tasks', value: MOCK_TASKS.length },
  { label: 'Completion Rate', value: `${Math.round((MOCK_TASKS.filter(t => t.status === 'Completed').length / MOCK_TASKS.length) * 100)}%` },
];

export default function AdminAnalytics() {
  return (
    <>
      <div>
        <h1 className="font-jakarta font-bold text-2xl text-[#1C1A23]">Analytics</h1>
        <p className="font-jakarta text-sm text-[#484554] mt-1">System-wide performance overview</p>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map(({ label, value }) => (
          <div key={label} className="bg-white rounded-xl adm-soft-card-shadow p-5 text-center">
            <p className="font-jakarta font-bold text-3xl text-[#6D4AFE] tabular-nums">{value}</p>
            <p className="font-jakarta text-sm text-[#484554] mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl adm-soft-card-shadow p-6 flex flex-col gap-4">
          <h2 className="font-jakarta font-semibold text-[#1C1A23]">Task Status Distribution</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={taskStatusData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#DCD6E8" />
              <XAxis dataKey="name" tick={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11, fill: '#484554' }} />
              <YAxis tick={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11, fill: '#484554' }} />
              <Tooltip contentStyle={{ fontFamily: 'Plus Jakarta Sans', fontSize: 12, borderRadius: 8, border: '1px solid #DCD6E8' }} />
              <Bar dataKey="value" fill="#6D4AFE" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl adm-soft-card-shadow p-6 flex flex-col gap-4">
          <h2 className="font-jakarta font-semibold text-[#1C1A23]">User Role Distribution</h2>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={userRoleData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                {userRoleData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ fontFamily: 'Plus Jakarta Sans', fontSize: 12, borderRadius: 8, border: '1px solid #DCD6E8' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl adm-soft-card-shadow p-6 flex flex-col gap-4 lg:col-span-2">
          <h2 className="font-jakarta font-semibold text-[#1C1A23]">Project Progress Overview</h2>
          <div className="flex flex-col gap-3">
            {MOCK_PROJECTS.map(p => (
              <div key={p.id} className="flex items-center gap-4">
                <span className="font-jakarta text-sm text-[#1C1A23] w-48 truncate shrink-0">{p.name}</span>
                <div className="flex-1 h-3 rounded-full bg-[#F1ECF8] overflow-hidden">
                  <div className="h-full rounded-full bg-[#6D4AFE] transition-all duration-500" style={{ width: `${p.progress}%` }} />
                </div>
                <span className="font-jakarta text-xs font-semibold text-[#6D4AFE] tabular-nums w-10 text-right">{p.progress}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
