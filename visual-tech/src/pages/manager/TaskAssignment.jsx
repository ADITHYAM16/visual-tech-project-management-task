import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MOCK_PROJECTS, MOCK_USERS } from '../../utils/constants';

const developers = MOCK_USERS.filter(u => u.role === 'Developer');

export default function TaskAssignment() {
  const [form, setForm] = useState({
    project: '', title: '', developer: '', priority: 'Medium',
    startDate: '', deadline: '', instructions: '',
  });
  const [saved, setSaved] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.project || !form.title || !form.developer) return;
    setSaved(true);
    setTimeout(() => { setSaved(false); setForm({ project: '', title: '', developer: '', priority: 'Medium', startDate: '', deadline: '', instructions: '' }); }, 2500);
  }

  return (
    <>
      <div>
        <h1 className="font-jakarta font-bold text-2xl text-[#252533]">Task Assignment</h1>
        <p className="font-jakarta text-sm text-[#6E6E7A] mt-1">Create and assign tasks to your team members</p>
      </div>

      <div className="max-w-2xl">
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-[#ECECF1] p-6 flex flex-col gap-5">
          {saved && (
            <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-[#E8F8F2] text-[#136F50]">
              <CheckCircle2 size={16} />
              <span className="font-jakarta text-sm font-semibold">Task assigned successfully!</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className="font-jakarta text-xs font-semibold text-[#252533]">Select Project *</span>
              <select required value={form.project} onChange={e => setForm(f => ({ ...f, project: e.target.value }))} className="px-3 py-2.5 rounded-lg border border-[#ECECF1] font-jakarta text-sm text-[#252533] focus:outline-none focus:ring-2 focus:ring-[#6554E8]/20 focus:border-[#6554E8]">
                <option value="">Choose a project...</option>
                {MOCK_PROJECTS.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
              </select>
            </label>

            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className="font-jakarta text-xs font-semibold text-[#252533]">Task Title *</span>
              <input required type="text" placeholder="Enter task title..." value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="px-3 py-2.5 rounded-lg border border-[#ECECF1] font-jakarta text-sm text-[#252533] placeholder:text-[#6E6E7A] focus:outline-none focus:ring-2 focus:ring-[#6554E8]/20 focus:border-[#6554E8]" />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-jakarta text-xs font-semibold text-[#252533]">Assign To *</span>
              <select required value={form.developer} onChange={e => setForm(f => ({ ...f, developer: e.target.value }))} className="px-3 py-2.5 rounded-lg border border-[#ECECF1] font-jakarta text-sm text-[#252533] focus:outline-none focus:ring-2 focus:ring-[#6554E8]/20 focus:border-[#6554E8]">
                <option value="">Select developer...</option>
                {developers.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-jakarta text-xs font-semibold text-[#252533]">Priority</span>
              <select value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))} className="px-3 py-2.5 rounded-lg border border-[#ECECF1] font-jakarta text-sm text-[#252533] focus:outline-none focus:ring-2 focus:ring-[#6554E8]/20 focus:border-[#6554E8]">
                {['Low', 'Medium', 'High'].map(p => <option key={p}>{p}</option>)}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-jakarta text-xs font-semibold text-[#252533]">Start Date</span>
              <input type="date" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} className="px-3 py-2.5 rounded-lg border border-[#ECECF1] font-jakarta text-sm text-[#252533] focus:outline-none focus:ring-2 focus:ring-[#6554E8]/20 focus:border-[#6554E8]" />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-jakarta text-xs font-semibold text-[#252533]">Deadline</span>
              <input type="date" value={form.deadline} onChange={e => setForm(f => ({ ...f, deadline: e.target.value }))} className="px-3 py-2.5 rounded-lg border border-[#ECECF1] font-jakarta text-sm text-[#252533] focus:outline-none focus:ring-2 focus:ring-[#6554E8]/20 focus:border-[#6554E8]" />
            </label>

            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className="font-jakarta text-xs font-semibold text-[#252533]">Instructions</span>
              <textarea rows={4} placeholder="Add task instructions or notes..." value={form.instructions} onChange={e => setForm(f => ({ ...f, instructions: e.target.value }))} className="px-3 py-2.5 rounded-lg border border-[#ECECF1] font-jakarta text-sm text-[#252533] placeholder:text-[#6E6E7A] focus:outline-none focus:ring-2 focus:ring-[#6554E8]/20 focus:border-[#6554E8] resize-none" />
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setForm({ project: '', title: '', developer: '', priority: 'Medium', startDate: '', deadline: '', instructions: '' })} className="flex-1 py-2.5 rounded-lg border border-[#ECECF1] font-jakarta text-sm font-semibold text-[#6E6E7A] hover:bg-[#F9F9FB] transition-colors">Clear</button>
            <button type="submit" className="flex-1 py-2.5 rounded-lg bg-[#6554E8] text-white font-jakarta text-sm font-semibold hover:bg-[#4B3C8F] transition-colors">Assign Task</button>
          </div>
        </form>
      </div>
    </>
  );
}
