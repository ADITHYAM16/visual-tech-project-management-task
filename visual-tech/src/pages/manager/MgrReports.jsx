import { FileDown, FileText } from 'lucide-react';

const reports = [
  { title: 'Project Progress Report', desc: 'Status, milestones and completion rates for all managed projects.', type: 'Project' },
  { title: 'Task Report', desc: 'All tasks with status, priority, assignee and due dates.', type: 'Task' },
  { title: 'Developer Performance Report', desc: 'Individual productivity, completion rates and overdue analysis.', type: 'Performance' },
  { title: 'Overdue Task Report', desc: 'All tasks past their deadline with escalation details.', type: 'Overdue' },
];

const typeColors = {
  Project: 'bg-[#F0ECFF] text-[#4B3C8F]',
  Task: 'bg-[#E8F8F2] text-[#136F50]',
  Performance: 'bg-[#EBF4FE] text-[#1E40AF]',
  Overdue: 'bg-[#FDECEE] text-[#A8242F]',
};

export default function MgrReports() {
  return (
    <>
      <div>
        <h1 className="font-jakarta font-bold text-2xl text-[#252533]">Reports</h1>
        <p className="font-jakarta text-sm text-[#6E6E7A] mt-1">Generate and export project reports</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map(({ title, desc, type }) => (
          <article key={title} className="bg-white rounded-xl border border-[#ECECF1] p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <div className="w-10 h-10 rounded-lg bg-[#F0ECFF] flex items-center justify-center shrink-0">
                <FileText size={18} className="text-[#6554E8]" />
              </div>
              <span className={`px-2.5 py-0.5 rounded-full font-jakarta text-[11px] font-semibold ${typeColors[type]}`}>{type}</span>
            </div>
            <div>
              <h3 className="font-jakarta font-semibold text-[#252533]">{title}</h3>
              <p className="font-jakarta text-xs text-[#6E6E7A] mt-1">{desc}</p>
            </div>
            <div className="flex gap-2 pt-1 border-t border-[#ECECF1]">
              <button className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#F0ECFF] text-[#6554E8] font-jakarta text-xs font-semibold hover:bg-[#6554E8] hover:text-white transition-colors">
                <FileDown size={13} />PDF
              </button>
              <button className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#E8F8F2] text-[#136F50] font-jakarta text-xs font-semibold hover:bg-[#20A77A] hover:text-white transition-colors">
                <FileDown size={13} />CSV
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
