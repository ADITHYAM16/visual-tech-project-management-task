import { useState } from 'react';
import { Search } from 'lucide-react';
import { MOCK_TASKS, PRIORITY_COLORS } from '../../utils/constants';
import StatusBadge from '../../components/common/StatusBadge';

export default function MgrTasks() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const statuses = ['All', 'Pending', 'In Progress', 'In Review', 'Completed', 'Overdue'];
  const filtered = MOCK_TASKS.filter(t =>
    (statusFilter === 'All' || t.status === statusFilter) &&
    (t.title.toLowerCase().includes(search.toLowerCase()) || t.project.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <div>
        <h1 className="font-jakarta font-bold text-2xl text-[#252533]">My Tasks</h1>
        <p className="font-jakarta text-sm text-[#6E6E7A] mt-1">All tasks across your managed projects</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6E6E7A] pointer-events-none" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks..." className="w-full pl-9 pr-4 py-2 rounded-lg border border-[#ECECF1] bg-white font-jakarta text-sm text-[#252533] placeholder:text-[#6E6E7A] focus:outline-none focus:ring-2 focus:ring-[#6554E8]/20 focus:border-[#6554E8]" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {statuses.map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-1.5 rounded-lg font-jakarta text-xs font-semibold transition-colors ${statusFilter === s ? 'bg-[#6554E8] text-white' : 'bg-white border border-[#ECECF1] text-[#6E6E7A] hover:bg-[#F0ECFF]'}`}>{s}</button>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-xl border border-[#ECECF1] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#ECECF1] bg-[#F9F9FB]">
                {['ID', 'Task Title', 'Project', 'Assignee', 'Priority', 'Status', 'Due Date'].map(h => (
                  <th key={h} className="py-3 px-4 font-jakarta text-xs font-semibold text-[#6E6E7A]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECECF1]">
              {filtered.map(t => (
                <tr key={t.id} className="hover:bg-[#F9F9FB] transition-colors">
                  <td className="py-3 px-4 font-jakarta text-xs font-mono text-[#6554E8]">{t.id}</td>
                  <td className="py-3 px-4 font-jakarta text-sm font-semibold text-[#252533]">{t.title}</td>
                  <td className="py-3 px-4 font-jakarta text-xs text-[#6E6E7A]">{t.project}</td>
                  <td className="py-3 px-4 font-jakarta text-xs text-[#6E6E7A]">{t.assignee}</td>
                  <td className="py-3 px-4 font-jakarta text-xs font-semibold" style={{ color: t.priority === 'High' ? '#B3261E' : t.priority === 'Medium' ? '#8C5A00' : '#1F6E4A' }}>{t.priority}</td>
                  <td className="py-3 px-4"><StatusBadge status={t.status} /></td>
                  <td className="py-3 px-4 font-jakarta text-xs text-[#6E6E7A] tabular-nums">{t.due}</td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} className="py-12 text-center font-jakarta text-sm text-[#6E6E7A]">No tasks found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
