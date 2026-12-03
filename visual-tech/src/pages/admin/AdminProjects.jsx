import { useState } from 'react';
import { Search, Plus, Pencil, Trash2, Archive } from 'lucide-react';
import { MOCK_PROJECTS } from '../../utils/constants';
import { progressColor } from '../../utils/formatters';

const statusColors = {
  'In Progress': 'bg-[#EBF4FE] text-[#1E40AF]',
  Planning: 'bg-[#FEF3C7] text-[#78350F]',
  Completed: 'bg-[#DCFCE7] text-[#14532D]',
  Archived: 'bg-[#F1ECF8] text-[#484554]',
};

export default function AdminProjects() {
  const [projects, setProjects] = useState(MOCK_PROJECTS);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', manager: '', deadline: '', status: 'Planning' });
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filtered = projects.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  function openCreate() { setEditProject(null); setForm({ name: '', description: '', manager: '', deadline: '', status: 'Planning' }); setShowModal(true); }
  function openEdit(p) { setEditProject(p); setForm({ name: p.name, description: p.description, manager: p.manager, deadline: p.deadline, status: p.status }); setShowModal(true); }

  function handleSave() {
    if (!form.name) return;
    if (editProject) {
      setProjects(ps => ps.map(p => p.id === editProject.id ? { ...p, ...form } : p));
    } else {
      setProjects(ps => [...ps, { id: Date.now(), ...form, progress: 0, team: 0 }]);
    }
    setShowModal(false);
  }

  function handleDelete(id) { setProjects(ps => ps.filter(p => p.id !== id)); setDeleteConfirm(null); }
  function handleArchive(id) { setProjects(ps => ps.map(p => p.id === id ? { ...p, status: 'Archived' } : p)); }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-jakarta font-bold text-2xl text-[#1C1A23]">Project Management</h1>
          <p className="font-jakarta text-sm text-[#484554] mt-1">All projects across Visual Tech</p>
        </div>
        <button onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#6D4AFE] text-white font-jakarta text-sm font-semibold hover:bg-[#4B3C8F] transition-colors">
          <Plus size={16} /><span>New Project</span>
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#484554] pointer-events-none" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects..." className="w-full pl-9 pr-4 py-2 rounded-lg border border-[#DCD6E8] bg-white font-jakarta text-sm text-[#1C1A23] placeholder:text-[#484554] focus:outline-none focus:ring-2 focus:ring-[#6D4AFE]/20 focus:border-[#6D4AFE]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(p => (
          <article key={p.id} className="bg-white rounded-xl adm-soft-card-shadow p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-jakarta font-semibold text-[#1C1A23] truncate">{p.name}</h3>
                <p className="font-jakarta text-xs text-[#484554] mt-0.5 line-clamp-2">{p.description}</p>
              </div>
              <span className={`shrink-0 px-2.5 py-0.5 rounded-full font-jakarta text-[11px] font-semibold ${statusColors[p.status] || 'bg-gray-100 text-gray-700'}`}>{p.status}</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-jakarta text-xs text-[#484554]">Progress</span>
                <span className="font-jakarta text-xs font-semibold text-[#1C1A23] tabular-nums">{p.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-[#F1ECF8] overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${p.progress}%`, background: progressColor(p.progress) }} />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-jakarta text-[#484554]">
              <span>PM: <span className="font-semibold text-[#1C1A23]">{p.manager}</span></span>
              <span>Due: <span className="font-semibold text-[#1C1A23]">{p.deadline}</span></span>
            </div>
            <div className="flex gap-2 pt-1 border-t border-[#DCD6E8]">
              <button onClick={() => openEdit(p)} className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#EAE4FF] text-[#4B3C8F] font-jakarta text-xs font-semibold hover:bg-[#6D4AFE] hover:text-white transition-colors"><Pencil size={12} />Edit</button>
              <button onClick={() => handleArchive(p.id)} className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#FEF3C7] text-[#78350F] font-jakarta text-xs font-semibold hover:bg-[#F59E0B] hover:text-white transition-colors"><Archive size={12} />Archive</button>
              <button onClick={() => setDeleteConfirm(p.id)} className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#FEE2E2] text-[#DC2626] font-jakarta text-xs font-semibold hover:bg-[#DC2626] hover:text-white transition-colors"><Trash2 size={12} />Delete</button>
            </div>
          </article>
        ))}
        {filtered.length === 0 && <p className="col-span-3 py-12 text-center font-jakarta text-sm text-[#484554]">No projects found.</p>}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-[#1E1844]/40 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl flex flex-col gap-4" onClick={e => e.stopPropagation()}>
            <h2 className="font-jakarta font-bold text-lg text-[#1C1A23]">{editProject ? 'Edit Project' : 'New Project'}</h2>
            {[['Project Name', 'name', 'text'], ['Description', 'description', 'text'], ['Project Manager', 'manager', 'text'], ['Deadline', 'deadline', 'text']].map(([label, key, type]) => (
              <label key={key} className="flex flex-col gap-1">
                <span className="font-jakarta text-xs font-semibold text-[#1C1A23]">{label}</span>
                <input type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} className="px-3 py-2 rounded-lg border border-[#DCD6E8] font-jakarta text-sm text-[#1C1A23] focus:outline-none focus:ring-2 focus:ring-[#6D4AFE]/20 focus:border-[#6D4AFE]" />
              </label>
            ))}
            <label className="flex flex-col gap-1">
              <span className="font-jakarta text-xs font-semibold text-[#1C1A23]">Status</span>
              <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} className="px-3 py-2 rounded-lg border border-[#DCD6E8] font-jakarta text-sm text-[#1C1A23] focus:outline-none focus:ring-2 focus:ring-[#6D4AFE]/20 focus:border-[#6D4AFE]">
                {['Planning', 'In Progress', 'Completed', 'Archived'].map(s => <option key={s}>{s}</option>)}
              </select>
            </label>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-lg border border-[#DCD6E8] font-jakarta text-sm font-semibold text-[#484554] hover:bg-[#F7F1FE] transition-colors">Cancel</button>
              <button onClick={handleSave} className="flex-1 py-2.5 rounded-lg bg-[#6D4AFE] text-white font-jakarta text-sm font-semibold hover:bg-[#4B3C8F] transition-colors">Save</button>
            </div>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 bg-[#1E1844]/40 z-50 flex items-center justify-center p-4" onClick={() => setDeleteConfirm(null)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-2xl flex flex-col gap-4" onClick={e => e.stopPropagation()}>
            <h2 className="font-jakarta font-bold text-lg text-[#1C1A23]">Delete Project?</h2>
            <p className="font-jakarta text-sm text-[#484554]">This will permanently delete the project and all associated data.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 rounded-lg border border-[#DCD6E8] font-jakarta text-sm font-semibold text-[#484554] hover:bg-[#F7F1FE] transition-colors">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-2.5 rounded-lg bg-[#DC2626] text-white font-jakarta text-sm font-semibold hover:bg-[#B91C1C] transition-colors">Delete</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
