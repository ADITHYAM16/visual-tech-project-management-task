import { FileDown, FileText } from 'lucide-react';

const reports = [
  { title: 'System Overview Report', desc: 'Total users, projects, tasks and completion rates.', type: 'System' },
  { title: 'User Activity Report', desc: 'Login history, role changes and account modifications.', type: 'User' },
  { title: 'Project Progress Report', desc: 'Status, progress and deadline tracking for all projects.', type: 'Project' },
  { title: 'Task Completion Report', desc: 'Task assignments, completions and overdue analysis.', type: 'Task' },
  { title: 'Developer Performance Report', desc: 'Individual developer productivity and task metrics.', type: 'Performance' },
  { title: 'Security Audit Report', desc: '2FA status, login anomalies and access history.', type: 'Security' },
];

const typeColors = {
  System: 'bg-[#EAE4FF] text-[#4B3C8F]',
  User: 'bg-[#EBF4FE] text-[#1E40AF]',
  Project: 'bg-[#FEF3C7] text-[#78350F]',
  Task: 'bg-[#DCFCE7] text-[#14532D]',
  Performance: 'bg-[#FEE2E2] text-[#DC2626]',
  Security: 'bg-[#F1ECF8] text-[#484554]',
};

export default function AdminReports() {
  return (
    <>
      <div>
        <h1 className="font-jakarta font-bold text-2xl text-[#1C1A23]">Reports</h1>
        <p className="font-jakarta text-sm text-[#484554] mt-1">Generate and export system reports</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {reports.map(({ title, desc, type }) => (
          <article key={title} className="bg-white rounded-xl adm-soft-card-shadow p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <div className="w-10 h-10 rounded-lg bg-[#EAE4FF] flex items-center justify-center shrink-0">
                <FileText size={18} className="text-[#6D4AFE]" />
              </div>
              <span className={`px-2.5 py-0.5 rounded-full font-jakarta text-[11px] font-semibold ${typeColors[type]}`}>{type}</span>
            </div>
            <div>
              <h3 className="font-jakarta font-semibold text-[#1C1A23]">{title}</h3>
              <p className="font-jakarta text-xs text-[#484554] mt-1">{desc}</p>
            </div>
            <div className="flex gap-2 pt-1 border-t border-[#DCD6E8]">
              <button className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#EAE4FF] text-[#4B3C8F] font-jakarta text-xs font-semibold hover:bg-[#6D4AFE] hover:text-white transition-colors">
                <FileDown size={13} />PDF
              </button>
              <button className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#DCFCE7] text-[#14532D] font-jakarta text-xs font-semibold hover:bg-[#16A34A] hover:text-white transition-colors">
                <FileDown size={13} />CSV
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
