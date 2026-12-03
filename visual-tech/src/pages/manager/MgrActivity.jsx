import { MOCK_ACTIVITY } from '../../utils/constants';

const typeIcons = { project: '📁', task: '✅', user: '👤', milestone: '🎯', auth: '🔐' };
const typeColors = {
  project: 'bg-[#EBF4FE] text-[#1E40AF]',
  task: 'bg-[#E8F8F2] text-[#136F50]',
  user: 'bg-[#F0ECFF] text-[#4B3C8F]',
  milestone: 'bg-[#FEF3C7] text-[#78350F]',
  auth: 'bg-[#FDECEE] text-[#A8242F]',
};

export default function MgrActivity() {
  return (
    <>
      <div>
        <h1 className="font-jakarta font-bold text-2xl text-[#252533]">Activity Logs</h1>
        <p className="font-jakarta text-sm text-[#6E6E7A] mt-1">Project and team activity history</p>
      </div>
      <div className="bg-white rounded-xl border border-[#ECECF1] flex flex-col divide-y divide-[#ECECF1]">
        {MOCK_ACTIVITY.map(({ id, user, action, entity, time, type }) => (
          <div key={id} className="flex items-center gap-4 p-4 hover:bg-[#F9F9FB] transition-colors">
            <span className="text-xl shrink-0">{typeIcons[type]}</span>
            <div className="flex-1 min-w-0">
              <p className="font-jakarta text-sm text-[#252533]"><span className="font-semibold">{user}</span> {action}</p>
              <p className="font-jakarta text-xs text-[#6554E8] mt-0.5">{entity}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className={`px-2.5 py-0.5 rounded-full font-jakarta text-[11px] font-semibold capitalize ${typeColors[type]}`}>{type}</span>
              <span className="font-jakarta text-xs text-[#6E6E7A]">{time}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
