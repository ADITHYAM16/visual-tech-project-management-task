import { MOCK_USERS, MOCK_TASKS } from '../../utils/constants';

const skills = {
  'Riya Menon': ['React', 'Node.js', 'PostgreSQL', 'Docker'],
  'Karan Patel': ['Python', 'FastAPI', 'Redis', 'AWS'],
  'Priya Nair': ['Vue.js', 'GraphQL', 'TypeScript', 'CI/CD'],
};

export default function TeamMembers() {
  const team = MOCK_USERS.filter(u => u.role === 'Developer');

  return (
    <>
      <div>
        <h1 className="font-jakarta font-bold text-2xl text-[#252533]">Team Members</h1>
        <p className="font-jakarta text-sm text-[#6E6E7A] mt-1">Your development team overview</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {team.map(u => {
          const activeTasks = MOCK_TASKS.filter(t => t.assignee === u.name && t.status !== 'Completed').length;
          const completedTasks = MOCK_TASKS.filter(t => t.assignee === u.name && t.status === 'Completed').length;
          const devSkills = skills[u.name] || ['JavaScript', 'React', 'CSS'];
          const workloadPct = Math.min(100, (activeTasks / 8) * 100);

          return (
            <article key={u.id} className="bg-white rounded-xl border border-[#ECECF1] p-5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <img src={u.profile_image} alt={u.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#F0ECFF]" />
                <div className="min-w-0">
                  <p className="font-jakarta font-semibold text-[#252533]">{u.name}</p>
                  <p className="font-jakarta text-xs text-[#6E6E7A]">Senior Developer</p>
                  <p className="font-jakarta text-[11px] text-[#6554E8] font-mono">{u.employee_id}</p>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-jakarta text-xs text-[#6E6E7A]">Current Workload</span>
                  <span className="font-jakarta text-xs font-semibold text-[#6554E8] tabular-nums">{activeTasks} active tasks</span>
                </div>
                <div className="h-2 rounded-full bg-[#F0ECFF] overflow-hidden">
                  <div className="h-full rounded-full bg-[#6554E8] transition-all duration-500" style={{ width: `${workloadPct}%` }} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[['Active', activeTasks, '#F0ECFF', '#6554E8'], ['Completed', completedTasks, '#E8F8F2', '#20A77A']].map(([label, val, bg, color]) => (
                  <div key={label} className="rounded-lg p-2.5 text-center" style={{ background: bg }}>
                    <p className="font-jakarta font-bold text-lg tabular-nums" style={{ color }}>{val}</p>
                    <p className="font-jakarta text-[11px]" style={{ color }}>{label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {devSkills.map(skill => (
                  <span key={skill} className="px-2 py-0.5 rounded-full bg-[#F0ECFF] text-[#6554E8] font-jakarta text-[11px] font-semibold">{skill}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
