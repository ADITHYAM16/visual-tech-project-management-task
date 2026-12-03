import { useState } from 'react';
import { Plus, Target, Pencil } from 'lucide-react';
import { MOCK_MILESTONES } from '../../utils/constants';
import { progressColor } from '../../utils/formatters';

const statusColors = {
  'In Progress': 'bg-[#EBF4FE] text-[#1E40AF]',
  Planning: 'bg-[#FEF3C7] text-[#78350F]',
  Completed: 'bg-[#DCFCE7] text-[#14532D]',
};

export default function Milestones() {
  const [milestones, setMilestones] = useState(MOCK_MILESTONES);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', project: '', target: '', status: 'Planning' });

  function handleSave() {
    if (!form.title) return;
    setMilestones(ms => [...ms, { id: Date.now(), ...form, progress: 0 }]);
    setShowModal(false);
    setForm({ title: '', project: '', target: '', status: 'Planning' });
  }

  function updateStatus(id, status) {
    setMilestones(ms => ms.map(m => m.id === id ? { ...m, status, progress: status === 'Completed' ? 100 : m.progress } : m));
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-jakarta font-bold text-2xl text-[#252533]">Goals & Milestones</h1>
          <p className="font-jakarta text-sm text-[#6E6E7A] mt-1">Track project milestones and key deliverables</p>
        </div>
        <button onClick={() => setShowModal(true)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#6554E8] text-white font-jakarta text-sm font-semibold hover:bg-[#4B3C8F] transition-colors">
          <Plus size={16} /><span>New Milestone</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {milestones.map(m => (
          <article key={m.id} className="bg-white rounded-xl border border-[#ECECF1] p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-lg bg-[#F0ECFF] flex items-center justify-center shrink-0">
                  <Target size={16} className="text-[#6554E8]" />
                </span>
                <div>
                  <h3 className="font-jakarta font-semibold text-[#252533]">{m.title}</h3>
                  <p className="font-jakarta text-xs text-[#6E6E7A]">{m.project}</p>
                </div>
              </div>
              <span className={`shrink-0 px-2.5 py-0.5 rounded-full font-jakarta text-[11px] font-semibold ${statusColors[m.status] || 'bg-gray-100 text-gray-700'}`}>{m.status}</span>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-jakarta text-xs text-[#6E6E7A]">Progress</span>
                <span className="font-jakarta text-xs font-semibold text-[#252533] tabular-nums">{m.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-[#F0ECFF] overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${m.progress}%`, background: progressColor(m.progress) }} />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-jakarta text-xs text-[#6E6E7A]">Target: <span className="font-semibold text-[#252533]">{m.target}</span></span>
              <div className="flex gap-1.5">
                {m.status !== 'Completed' && (
                  <button onClick={() => updateStatus(m.id, 'Completed')} className="px-2.5 py-1 rounded-lg bg-[#E8F8F2] text-[#136F50] font-jakarta text-[11px] font-semibold hover:bg-[#20A77A] hover:text-white transition-colors">Mark Done</button>
                )}
                <button className="p-1.5 rounded-lg bg-[#F0ECFF] text-[#6554E8] hover:bg-[#6554E8] hover:text-white transition-colors"><Pencil size={12} /></button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-[#252533]/40 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl flex flex-col gap-4" onClick={e => e.stopPropagation()}>
            <h2 className="font-jakarta font-bold text-lg text-[#252533]">New Milestone</h2>
            {[['Title', 'title', 'text'], ['Project', 'project', 'text'], ['Target Date', 'target', 'text']].map(([label, key, type]) => (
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
