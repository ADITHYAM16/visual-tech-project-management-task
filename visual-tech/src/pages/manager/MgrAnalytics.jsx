import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, Legend
} from 'recharts';
import { MOCK_PROJECTS, MOCK_TASKS } from '../../utils/constants';

const taskByProject = MOCK_PROJECTS.map(p => ({
  name: p.name.split(' ').slice(0, 2).join(' '),
  total: MOCK_TASKS.filter(t => t.project === p.name).length,
  completed: MOCK_TASKS.filter(t => t.project === p.name && t.status === 'Completed').length,
}));

const completionTrend = [
  { week: 'W1', completed: 2, assigned: 5 },
  { week: 'W2', completed: 4, assigned: 6 },
  { week: 'W3', completed: 3, assigned: 4 },
  { week: 'W4', completed: 6, assigned: 7 },
  { week: 'W5', completed: 5, assigned: 6 },
  { week: 'W6', completed: 8, assigned: 9 },
];

const devProductivity = [
  { dev: 'Riya M.', completed: 5, overdue: 1 },
  { dev: 'Karan P.', completed: 4, overdue: 0 },
  { dev: 'Priya N.', completed: 3, overdue: 1 },
];

const statusPie = [
  { name: 'Completed', value: MOCK_TASKS.filter(t => t.status === 'Completed').length },
  { name: 'In Progress', value: MOCK_TASKS.filter(t => t.status === 'In Progress').length },
  { name: 'Pending', value: MOCK_TASKS.filter(t => t.status === 'Pending').length },
  { name: 'Overdue', value: MOCK_TASKS.filter(t => t.status === 'Overdue').length },
];
const PIE_COLORS = ['#6554E8', '#20A77A', '#F4A340', '#E45B65'];

export default function MgrAnalytics() {
  return (
    <>
      <div>
        <h1 className="font-jakarta font-bold text-2xl text-[#252533]">Analytics</h1>
        <p className="font-jakarta text-sm text-[#6E6E7A] mt-1">Project and team performance insights</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-[#ECECF1] p-6 flex flex-col gap-4">
          <h2 className="font-jakarta font-semibold text-[#252533]">Tasks by Project</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={taskByProject} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ECECF1" />
              <XAxis dataKey="name" tick={{ fontFamily: 'Plus Jakarta Sans', fontSize: 10, fill: '#6E6E7A' }} />
              <YAxis tick={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11, fill: '#6E6E7A' }} />
              <Tooltip contentStyle={{ fontFamily: 'Plus Jakarta Sans', fontSize: 12, borderRadius: 8, border: '1px solid #ECECF1' }} />
              <Legend wrapperStyle={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11 }} />
              <Bar dataKey="total" fill="#EB4D9B" radius={[4, 4, 0, 0]} name="Total" />
              <Bar dataKey="completed" fill="#6554E8" radius={[4, 4, 0, 0]} name="Completed" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-[#ECECF1] p-6 flex flex-col gap-4">
          <h2 className="font-jakarta font-semibold text-[#252533]">Task Status Distribution</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={statusPie} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" paddingAngle={3}>
                {statusPie.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ fontFamily: 'Plus Jakarta Sans', fontSize: 12, borderRadius: 8, border: '1px solid #ECECF1' }} />
              <Legend wrapperStyle={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-[#ECECF1] p-6 flex flex-col gap-4">
          <h2 className="font-jakarta font-semibold text-[#252533]">Task Completion Over Time</h2>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={completionTrend} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="mgr-grad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6554E8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6554E8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="mgr-grad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EB4D9B" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#EB4D9B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ECECF1" />
              <XAxis dataKey="week" tick={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11, fill: '#6E6E7A' }} />
              <YAxis tick={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11, fill: '#6E6E7A' }} />
              <Tooltip contentStyle={{ fontFamily: 'Plus Jakarta Sans', fontSize: 12, borderRadius: 8, border: '1px solid #ECECF1' }} />
              <Legend wrapperStyle={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11 }} />
              <Area type="monotone" dataKey="assigned" stroke="#EB4D9B" strokeWidth={2} fill="url(#mgr-grad2)" name="Assigned" />
              <Area type="monotone" dataKey="completed" stroke="#6554E8" strokeWidth={2} fill="url(#mgr-grad1)" name="Completed" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-[#ECECF1] p-6 flex flex-col gap-4">
          <h2 className="font-jakarta font-semibold text-[#252533]">Developer Productivity</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={devProductivity} layout="vertical" margin={{ top: 4, right: 8, left: 20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ECECF1" />
              <XAxis type="number" tick={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11, fill: '#6E6E7A' }} />
              <YAxis dataKey="dev" type="category" tick={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11, fill: '#6E6E7A' }} />
              <Tooltip contentStyle={{ fontFamily: 'Plus Jakarta Sans', fontSize: 12, borderRadius: 8, border: '1px solid #ECECF1' }} />
              <Legend wrapperStyle={{ fontFamily: 'Plus Jakarta Sans', fontSize: 11 }} />
              <Bar dataKey="completed" fill="#6554E8" radius={[0, 4, 4, 0]} name="Completed" />
              <Bar dataKey="overdue" fill="#E45B65" radius={[0, 4, 4, 0]} name="Overdue" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
}
