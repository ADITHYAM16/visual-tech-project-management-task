import { useAuth } from '../../context/AuthContext';
import { MOCK_PROJECTS } from '../../utils/constants';

export default function MgrProfile() {
  const { user } = useAuth();

  return (
    <>
      <div>
        <h1 className="font-jakarta font-bold text-2xl text-[#252533]">My Profile</h1>
        <p className="font-jakarta text-sm text-[#6E6E7A] mt-1">Your account information and project overview</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white rounded-xl border border-[#ECECF1] p-6 flex flex-col items-center gap-4 text-center">
          <img src={user?.profile_image} alt={user?.full_name} className="w-24 h-24 rounded-full object-cover border-4 border-[#F0ECFF]" />
          <div>
            <h2 className="font-jakarta font-bold text-xl text-[#252533]">{user?.full_name}</h2>
            <p className="font-jakarta text-sm text-[#6E6E7A] mt-0.5">Project Manager</p>
            <p className="font-jakarta text-xs text-[#6554E8] font-mono mt-0.5">{user?.employee_id}</p>
          </div>
          <div className="w-full grid grid-cols-2 gap-2">
            {[['Projects', MOCK_PROJECTS.length], ['Team Size', 3]].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-[#F0ECFF] p-3 text-center">
                <p className="font-jakarta font-bold text-xl text-[#6554E8] tabular-nums">{v}</p>
                <p className="font-jakarta text-xs text-[#6E6E7A]">{k}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="bg-white rounded-xl border border-[#ECECF1] p-6 flex flex-col gap-4">
            <h2 className="font-jakarta font-semibold text-[#252533]">Account Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[['Full Name', user?.full_name], ['Email', user?.email], ['Employee ID', user?.employee_id], ['Role', 'Project Manager']].map(([label, value]) => (
                <div key={label} className="flex flex-col gap-1">
                  <span className="font-jakarta text-xs font-semibold text-[#6E6E7A]">{label}</span>
                  <span className="font-jakarta text-sm text-[#252533] px-3 py-2 rounded-lg bg-[#F9F9FB] border border-[#ECECF1]">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#ECECF1] p-6 flex flex-col gap-3">
            <h2 className="font-jakarta font-semibold text-[#252533]">Managed Projects</h2>
            <div className="flex flex-col gap-2">
              {MOCK_PROJECTS.map(p => (
                <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-[#F9F9FB]">
                  <span className="font-jakarta text-sm font-semibold text-[#252533]">{p.name}</span>
                  <span className="font-jakarta text-xs text-[#6554E8] font-semibold tabular-nums">{p.progress}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
