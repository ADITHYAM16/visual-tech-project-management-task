import { useState } from 'react';
import { MOCK_ACTIVITY } from '../../utils/constants';

const typeIcons = { project: '📁', task: '✅', user: '👤', milestone: '🎯', auth: '🔐' };
const typeColors = { project: 'bg-[#EBF4FE] text-[#1E40AF]', task: 'bg-[#DCFCE7] text-[#14532D]', user: 'bg-[#EAE4FF] text-[#4B3C8F]', milestone: 'bg-[#FEF3C7] text-[#78350F]', auth: 'bg-[#FEE2E2] text-[#DC2626]' };

export default function AdminActivity() {
  const [typeFilter, setTypeFilter] = useState('All');
  const types = ['All', 'project', 'task', 'user', 'milestone', 'auth'];
  const filtered = MOCK_ACTIVITY.filter(a => typeFilter === 'All' || a.type === typeFilter);

  return (
    <>
      <div>
        <h1 className="font-jakarta font-bold text-2xl text-[#1C1A23]">Activity Logs</h1>
        <p className="font-jakarta text-sm text-[#484554] mt-1">Complete audit trail of all system events</p>
      </div>
      <div className="flex gap-2 flex-wrap">
        {types.map(t => (
          <button key={t} onClick={() => setTypeFilter(t)} className={`px-3 py-1.5 rounded-lg font-jakarta text-xs font-semibold capitalize transition-colors ${typeFilter === t ? 'bg-[#6D4AFE] text-white' : 'bg-white border border-[#DCD6E8] text-[#484554] hover:bg-[#EAE4FF]'}`}>{t}</button>
        ))}
      </div>
      <div className="bg-white rounded-xl adm-soft-card-shadow flex flex-col divide-y divide-[#DCD6E8]">
        {filtered.map(({ id, user, action, entity, time, type }) => (
          <div key={id} className="flex items-center gap-4 p-4 hover:bg-[#F7F1FE]/50 transition-colors">
            <span className="text-xl shrink-0">{typeIcons[type]}</span>
            <div className="flex-1 min-w-0">
              <p className="font-jakarta text-sm text-[#1C1A23]"><span className="font-semibold">{user}</span> {action}</p>
              <p className="font-jakarta text-xs text-[#6D4AFE] mt-0.5">{entity}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className={`px-2.5 py-0.5 rounded-full font-jakarta text-[11px] font-semibold capitalize ${typeColors[type]}`}>{type}</span>
              <span className="font-jakarta text-xs text-[#484554]">{time}</span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="py-12 text-center font-jakarta text-sm text-[#484554]">No activity found.</p>}
      </div>
    </>
  );
}
