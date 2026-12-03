import { useState } from 'react';
import { Plus, Pencil, Eye } from 'lucide-react';
import { MOCK_PROJECTS } from '../../utils/constants';
import { progressColor } from '../../utils/formatters';

const statusColors = {
  'In Progress': 'bg-[#EBF4FE] text-[#1E40AF]',
  Planning: 'bg-[#FEF3C7] text-[#78350F]',
  Completed: 'bg-[#DCFCE7] text-[#14532D]',
};

export default function MgrProjects() {
  const [projects, setProjects] = useState(MOCK_PROJECTS);
  const [showModal, setShowModal] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', deadline: '', status: 'Planning' });

  function openCreate() { setEditProject(null); setForm({ name: '', description: '', deadline: '', status: 'Planning' }); setShowModal(true); }
  function openEdit(p) { setEditProject(p); setForm({ name: p.name, description: p.description, deadline: p.deadline, status: p.status }); setShowModal(true); }

  function handleSave() {
    if (!form.name) return;
    if (editProject) {
      setProjects(ps => ps.map(p => p.id === editProject.id ? { ...p, ...form } : p));
    } else {
      setProjects(ps => [...ps, { id: Date.now(), ...form, manager: 'Adithya Rao', progress: 0, team: 0 }]);
    }
    setShowModal(false);
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-jakarta font-bold text-2xl text-[#252533]">Projects</h1>
          <p className="font-jakarta text-sm text-[#6E6E7A] mt-1">Manage your assigned projects</p>
        </div>
        <button onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#6554E8] text-white font-jakarta text-sm font-semibold hover:bg-[#4B3C8F] transition-colors">
          <Plus size={16} /><span>New Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {projects.map(p => (
          <article key={p.id} className="bg-white rounded-xl border border-[#ECECF1] p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-jakarta font-semibold text-[#252533]">{p.name}</h3>
              <span className={`shrink-0 px-2.5 py-0.5 rounded-full font-jakarta text-[11px] font-semibold ${statusColors[p.status] || 'bg-gray-100 text-gray-700'}`}>{p.status}</span>
            </div>
            <p className="font-jakarta text-xs text-[#6E6E7A] line-clamp-2">{p.description}</p>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-jakarta text-xs text-[#6E6E7A]">Progress</span>
                <span className="font-jakarta text-xs font-semibold text-[#252533] tabular-nums">{p.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-[#F0ECFF] overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${p.progress}%`, background: progressColor(p.progress) }} />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-jakarta text-[#6E6E7A]">
              <span>{p.team} members</span>
              <span>Due: {p.deadline}</span>
            </div>
            <div className="flex gap-2 pt-1 border-t border-[#ECECF1]">
              <button onClick={() => openEdit(p)} className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#F0ECFF] text-[#6554E8] font-jakarta text-xs font-semibold hover:bg-[#6554E8] hover:text-white transition-colors"><Pencil size={12} />Edit</button>
              <button className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#F9F9FB] text-[#6E6E7A] font-jakarta text-xs font-semibold hover:bg-[#ECECF1] transition-colors"><Eye size={12} />View</button>
            </div>
          </article>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-[#252533]/40 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl flex flex-col gap-4" onClick={e => e.stopPropagation()}>
            <h2 className="font-jakarta font-bold text-lg text-[#252533]">{editProject ? 'Edit Project' : 'New Project'}</h2>
            {[['Project Name', 'name', 'text'], ['Description', 'description', 'text'], ['Deadline', 'deadline', 'text']].map(([label, key, type]) => (
              <label key={key} className="flex flex-col gap-1">
                <span className="font-jakarta text-xs font-semibold text-[#252533]">{label}</span>
                <input type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} className="px-3 py-2 rounded-lg border border-[#ECECF1] font-jakarta text-sm text-[#252533] focus:outline-none focus:ring-2 focus:ring-[#6554E8]/20 focus:border-[#6554E8]" />
              </label>
            ))}
            <label className="flex flex-col gap-1">
              <span className="font-jakarta text-xs font-semibold text-[#252533]">Status</span>
              <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} className="px-3 py-2 rounded-lg border border-[#ECECF1] font-jakarta text-sm text-[#252533] focus:outline-none focus:ring-2 focus:ring-[#6554E8]/20 focus:border-[#6554E8]">
                {['Planning', 'In Progress', 'Completed'].map(s => <option key={s}>{s}</option>)}
              </select>
            </label>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-lg border border-[#ECECF1] font-jakarta text-sm font-semibold text-[#6E6E7A] hover:bg-[#F9F9FB] transition-colors">Cancel</button>
              <button onClick={handleSave} className="flex-1 py-2.5 rounded-lg bg-[#6554E8] text-white font-jakarta text-sm font-semibold hover:bg-[#4B3C8F] transition-colors">Save</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
