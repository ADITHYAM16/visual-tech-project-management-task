import { useState } from 'react';
import { Search } from 'lucide-react';
import { MOCK_TASKS, PRIORITY_COLORS } from '../../utils/constants';
import StatusBadge from '../../components/common/StatusBadge';

export default function AdminTasks() {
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
        <h1 className="font-jakarta font-bold text-2xl text-[#1C1A23]">Task Management</h1>
        <p className="font-jakarta text-sm text-[#484554] mt-1">Monitor all system tasks and assignments</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#484554] pointer-events-none" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks..." className="w-full pl-9 pr-4 py-2 rounded-lg border border-[#DCD6E8] bg-white font-jakarta text-sm text-[#1C1A23] placeholder:text-[#484554] focus:outline-none focus:ring-2 focus:ring-[#6D4AFE]/20 focus:border-[#6D4AFE]" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {statuses.map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-1.5 rounded-lg font-jakarta text-xs font-semibold transition-colors ${statusFilter === s ? 'bg-[#6D4AFE] text-white' : 'bg-white border border-[#DCD6E8] text-[#484554] hover:bg-[#EAE4FF]'}`}>{s}</button>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-xl adm-soft-card-shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#DCD6E8] bg-[#F7F1FE]">
                {['Task ID', 'Title', 'Project', 'Assignee', 'Priority', 'Status', 'Due Date'].map(h => (
                  <th key={h} className="py-3 px-4 font-jakarta text-xs font-semibold text-[#484554]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCD6E8]">
              {filtered.map(t => (
                <tr key={t.id} className="hover:bg-[#F7F1FE]/50 transition-colors">
                  <td className="py-3 px-4 font-jakarta text-xs font-mono text-[#6D4AFE]">{t.id}</td>
                  <td className="py-3 px-4 font-jakarta text-sm font-semibold text-[#1C1A23]">{t.title}</td>
                  <td className="py-3 px-4 font-jakarta text-xs text-[#484554]">{t.project}</td>
                  <td className="py-3 px-4 font-jakarta text-xs text-[#484554]">{t.assignee}</td>
                  <td className="py-3 px-4">
                    <span className={`font-jakarta text-xs font-semibold ${PRIORITY_COLORS[t.priority]}`}>{t.priority}</span>
                  </td>
                  <td className="py-3 px-4"><StatusBadge status={t.status} /></td>
                  <td className="py-3 px-4 font-jakarta text-xs text-[#484554] tabular-nums">{t.due}</td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} className="py-12 text-center font-jakarta text-sm text-[#484554]">No tasks found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
