import { useState } from 'react';
import { Search } from 'lucide-react';
import { MOCK_TASKS, PRIORITY_COLORS } from '../../utils/constants';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'In Review', 'Completed'];

const statusBg = {
  Pending: 'bg-[#C9C9EF] text-[#073B3B]',
  'In Progress': 'bg-[#A9DDD6] text-[#073B3B]',
  'In Review': 'bg-[#F2BFC8] text-[#073B3B]',
  Completed: 'bg-[#D8EFB7] text-[#073B3B]',
  Overdue: 'bg-[#F2BFC8] text-[#B3261E]',
};

export default function MyTasks() {
  const [tasks, setTasks] = useState(MOCK_TASKS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const statuses = ['All', ...STATUS_OPTIONS, 'Overdue'];
  const filtered = tasks.filter(t =>
    (statusFilter === 'All' || t.status === statusFilter) &&
    (t.title.toLowerCase().includes(search.toLowerCase()) || t.project.toLowerCase().includes(search.toLowerCase()))
  );

  function updateStatus(id, newStatus) {
    setTasks(ts => ts.map(t => t.id === id ? { ...t, status: newStatus } : t));
  }

  return (
    <>
      <div>
        <h1 className="font-wix font-bold text-[28px] text-[#183B3B]">My Tasks</h1>
        <p className="font-instrument text-sm text-[#516261] mt-1">All tasks assigned to you</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#516261] pointer-events-none" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks..." className="w-full pl-9 pr-4 py-2 rounded-full border border-[#D4E6E5] bg-white font-instrument text-sm text-[#183B3B] placeholder:text-[#516261] focus:outline-none focus:ring-2 focus:ring-[#073B3B]/20" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {statuses.map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-1.5 rounded-full font-instrument text-xs font-semibold transition-colors ${statusFilter === s ? 'bg-[#073B3B] text-white' : 'bg-white border border-[#D4E6E5] text-[#516261] hover:bg-[#EAF5F2]'}`}>{s}</button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#D4E6E5] dev-card-shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#D4E6E5] bg-[#EAF5F2]">
                {['Task ID', 'Task Title', 'Project', 'Priority', 'Status', 'Due Date', 'Update Status'].map(h => (
                  <th key={h} className="py-3 px-4 font-instrument text-xs font-semibold text-[#516261]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D4E6E5]">
              {filtered.map(t => (
                <tr key={t.id} className="hover:bg-[#EAF5F2]/50 transition-colors">
                  <td className="py-3 px-4 font-instrument text-xs font-mono text-[#073B3B]">{t.id}</td>
                  <td className="py-3 px-4 font-instrument text-sm font-semibold text-[#183B3B]">{t.title}</td>
                  <td className="py-3 px-4 font-instrument text-xs text-[#516261]">{t.project}</td>
                  <td className="py-3 px-4">
                    <span className={`font-instrument text-xs font-semibold ${PRIORITY_COLORS[t.priority]}`}>{t.priority}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-instrument text-xs font-semibold ${statusBg[t.status] || 'bg-gray-100 text-gray-700'}`}>{t.status}</span>
                  </td>
                  <td className="py-3 px-4 font-instrument text-xs text-[#516261] tabular-nums">{t.due}</td>
                  <td className="py-3 px-4">
                    {t.status !== 'Completed' && t.status !== 'Overdue' && (
                      <select
                        value={t.status}
                        onChange={e => updateStatus(t.id, e.target.value)}
                        className="px-2 py-1 rounded-full border border-[#D4E6E5] bg-[#EAF5F2] font-instrument text-xs text-[#183B3B] focus:outline-none focus:ring-2 focus:ring-[#073B3B]/20"
                      >
                        {STATUS_OPTIONS.map(s => <option key={s}>{s}</option>)}
                      </select>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} className="py-12 text-center font-instrument text-sm text-[#516261]">No tasks found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
