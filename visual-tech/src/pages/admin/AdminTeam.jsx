import { MOCK_USERS, MOCK_TASKS } from '../../utils/constants';

export default function AdminTeam() {
  const team = MOCK_USERS.filter(u => u.role === 'Developer' || u.role === 'Project Manager');

  return (
    <>
      <div>
        <h1 className="font-jakarta font-bold text-2xl text-[#1C1A23]">Team Management</h1>
        <p className="font-jakarta text-sm text-[#484554] mt-1">Developers and managers across all projects</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {team.map(u => {
          const activeTasks = MOCK_TASKS.filter(t => t.assignee === u.name && t.status !== 'Completed').length;
          const completedTasks = MOCK_TASKS.filter(t => t.assignee === u.name && t.status === 'Completed').length;
          return (
            <article key={u.id} className="bg-white rounded-xl adm-soft-card-shadow p-5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <img src={u.profile_image} alt={u.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#EAE4FF]" />
                <div className="min-w-0">
                  <p className="font-jakarta font-semibold text-[#1C1A23]">{u.name}</p>
                  <p className="font-jakarta text-xs text-[#484554]">{u.role}</p>
                  <p className="font-jakarta text-[11px] text-[#6D4AFE] font-mono">{u.employee_id}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[['Active Tasks', activeTasks, '#EBF4FE', '#1E40AF'], ['Completed', completedTasks, '#DCFCE7', '#14532D']].map(([label, val, bg, color]) => (
                  <div key={label} className="rounded-lg p-3 text-center" style={{ background: bg }}>
                    <p className="font-jakarta font-bold text-xl tabular-nums" style={{ color }}>{val}</p>
                    <p className="font-jakarta text-[11px]" style={{ color }}>{label}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs font-jakarta">
                <span className="text-[#484554]">Status</span>
                <span className={`px-2.5 py-0.5 rounded-full font-semibold ${u.status === 'Active' ? 'bg-[#DCFCE7] text-[#14532D]' : 'bg-[#FEE2E2] text-[#DC2626]'}`}>{u.status}</span>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
