import { MOCK_PROJECTS } from '../../utils/constants';
import { progressColor } from '../../utils/formatters';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const statusColors = {
  'In Progress': 'bg-[#A9DDD6] text-[#073B3B]',
  Planning: 'bg-[#C9C9EF] text-[#073B3B]',
  Completed: 'bg-[#D8EFB7] text-[#073B3B]',
};

export default function MyProjects() {
  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-wix font-bold text-[28px] text-[#183B3B]">My Projects</h1>
          <p className="font-instrument text-sm text-[#516261] mt-1">Projects you are currently assigned to</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {MOCK_PROJECTS.filter(p => p.status !== 'Completed').map(p => (
          <article key={p.id} className="bg-white rounded-xl border border-[#D4E6E5] p-5 flex flex-col gap-4 dev-card-shadow">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-wix font-semibold text-[#183B3B]">{p.name}</h3>
              <span className={`shrink-0 px-2.5 py-0.5 rounded-full font-instrument text-[11px] font-semibold ${statusColors[p.status] || 'bg-gray-100 text-gray-700'}`}>{p.status}</span>
            </div>
            <p className="font-instrument text-xs text-[#516261] line-clamp-2">{p.description}</p>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-instrument text-xs text-[#516261]">Progress</span>
                <span className="font-instrument text-xs font-semibold text-[#183B3B] tabular-nums">{p.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-[#EAF5F2] overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${p.progress}%`, background: progressColor(p.progress) }} />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-instrument text-[#516261]">
              <span>PM: <span className="font-semibold text-[#183B3B]">{p.manager}</span></span>
              <span>{p.team} members</span>
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-[#D4E6E5]">
              <span className="font-instrument text-xs text-[#516261]">Due: <span className="font-semibold text-[#183B3B]">{p.deadline}</span></span>
              <Link to="/developer/tasks" className="inline-flex items-center gap-1 font-instrument text-xs font-semibold text-[#073B3B] hover:underline">
                View Tasks <ArrowRight size={12} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
