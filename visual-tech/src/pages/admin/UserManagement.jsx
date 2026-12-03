import { useState } from 'react';
import { Search, Plus, CheckCircle2, XCircle, Pencil, Trash2, UserCheck, UserX } from 'lucide-react';
import { MOCK_USERS } from '../../utils/constants';

const roleColors = {
  'Super Admin': 'bg-[#EAE4FF] text-[#4B3C8F]',
  'System Admin': 'bg-[#DCFCE7] text-[#14532D]',
  'Project Manager': 'bg-[#FEF3C7] text-[#78350F]',
  Developer: 'bg-[#EBF4FE] text-[#1E40AF]',
};

export default function UserManagement() {
  const [users, setUsers] = useState(MOCK_USERS);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', role: 'Developer', employee_id: '' });
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const roles = ['All', 'Super Admin', 'System Admin', 'Project Manager', 'Developer'];
  const filtered = users.filter(u =>
    (roleFilter === 'All' || u.role === roleFilter) &&
    (u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
  );

  function openCreate() { setEditUser(null); setForm({ name: '', email: '', role: 'Developer', employee_id: '' }); setShowModal(true); }
  function openEdit(u) { setEditUser(u); setForm({ name: u.name, email: u.email, role: u.role, employee_id: u.employee_id }); setShowModal(true); }

  function handleSave() {
    if (!form.name || !form.email) return;
    if (editUser) {
      setUsers(us => us.map(u => u.id === editUser.id ? { ...u, ...form } : u));
    } else {
      setUsers(us => [...us, { id: Date.now(), ...form, status: 'Active', twoFA: false, lastActive: 'Just now', profile_image: users[0].profile_image }]);
    }
    setShowModal(false);
  }

  function handleDelete(id) { setUsers(us => us.filter(u => u.id !== id)); setDeleteConfirm(null); }
  function toggleStatus(id) { setUsers(us => us.map(u => u.id === id ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u)); }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-jakarta font-bold text-2xl text-[#1C1A23]">User Management</h1>
          <p className="font-jakarta text-sm text-[#484554] mt-1">Manage all Visual Tech accounts and roles</p>
        </div>
        <button onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#6D4AFE] text-white font-jakarta text-sm font-semibold hover:bg-[#4B3C8F] transition-colors">
          <Plus size={16} /><span>Add User</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#484554] pointer-events-none" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..." className="w-full pl-9 pr-4 py-2 rounded-lg border border-[#DCD6E8] bg-white font-jakarta text-sm text-[#1C1A23] placeholder:text-[#484554] focus:outline-none focus:ring-2 focus:ring-[#6D4AFE]/20 focus:border-[#6D4AFE]" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {roles.map(r => (
            <button key={r} onClick={() => setRoleFilter(r)} className={`px-3 py-1.5 rounded-lg font-jakarta text-xs font-semibold transition-colors ${roleFilter === r ? 'bg-[#6D4AFE] text-white' : 'bg-white border border-[#DCD6E8] text-[#484554] hover:bg-[#EAE4FF]'}`}>{r}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl adm-soft-card-shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#DCD6E8] bg-[#F7F1FE]">
                {['Member', 'Email', 'Employee ID', 'Role', '2FA', 'Status', 'Last Active', 'Actions'].map(h => (
                  <th key={h} className="py-3 px-4 font-jakarta text-xs font-semibold text-[#484554]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCD6E8]">
              {filtered.map(u => (
                <tr key={u.id} className="hover:bg-[#F7F1FE]/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <img src={u.profile_image} alt={u.name} className="w-8 h-8 rounded-full object-cover shrink-0" />
                      <span className="font-jakarta text-sm font-semibold text-[#1C1A23]">{u.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-jakarta text-xs text-[#484554]">{u.email}</td>
                  <td className="py-3 px-4 font-jakarta text-xs text-[#484554] font-mono">{u.employee_id}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full font-jakarta text-[11px] font-semibold ${roleColors[u.role] || 'bg-gray-100 text-gray-700'}`}>{u.role}</span>
                  </td>
                  <td className="py-3 px-4">
                    {u.twoFA ? <CheckCircle2 size={16} className="text-[#16A34A]" /> : <XCircle size={16} className="text-[#DC2626]" />}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full font-jakarta text-[11px] font-semibold ${u.status === 'Active' ? 'bg-[#DCFCE7] text-[#14532D]' : 'bg-[#FEE2E2] text-[#DC2626]'}`}>{u.status}</span>
                  </td>
                  <td className="py-3 px-4 font-jakarta text-xs text-[#484554]">{u.lastActive}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(u)} className="p-1.5 rounded-lg bg-[#EAE4FF] text-[#4B3C8F] hover:bg-[#6D4AFE] hover:text-white transition-colors" aria-label="Edit user"><Pencil size={13} /></button>
                      <button onClick={() => toggleStatus(u.id)} className="p-1.5 rounded-lg bg-[#FEF3C7] text-[#78350F] hover:bg-[#F59E0B] hover:text-white transition-colors" aria-label="Toggle status">
                        {u.status === 'Active' ? <UserX size={13} /> : <UserCheck size={13} />}
                      </button>
                      <button onClick={() => setDeleteConfirm(u.id)} className="p-1.5 rounded-lg bg-[#FEE2E2] text-[#DC2626] hover:bg-[#DC2626] hover:text-white transition-colors" aria-label="Delete user"><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="py-12 text-center font-jakarta text-sm text-[#484554]">No users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-[#1E1844]/40 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl flex flex-col gap-4" onClick={e => e.stopPropagation()}>
            <h2 className="font-jakarta font-bold text-lg text-[#1C1A23]">{editUser ? 'Edit User' : 'Add New User'}</h2>
            {[['Full Name', 'name', 'text'], ['Email Address', 'email', 'email'], ['Employee ID', 'employee_id', 'text']].map(([label, key, type]) => (
              <label key={key} className="flex flex-col gap-1">
                <span className="font-jakarta text-xs font-semibold text-[#1C1A23]">{label}</span>
                <input type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} className="px-3 py-2 rounded-lg border border-[#DCD6E8] font-jakarta text-sm text-[#1C1A23] focus:outline-none focus:ring-2 focus:ring-[#6D4AFE]/20 focus:border-[#6D4AFE]" />
              </label>
            ))}
            <label className="flex flex-col gap-1">
              <span className="font-jakarta text-xs font-semibold text-[#1C1A23]">Role</span>
              <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} className="px-3 py-2 rounded-lg border border-[#DCD6E8] font-jakarta text-sm text-[#1C1A23] focus:outline-none focus:ring-2 focus:ring-[#6D4AFE]/20 focus:border-[#6D4AFE]">
                {['Super Admin', 'System Admin', 'Project Manager', 'Developer'].map(r => <option key={r}>{r}</option>)}
              </select>
            </label>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-lg border border-[#DCD6E8] font-jakarta text-sm font-semibold text-[#484554] hover:bg-[#F7F1FE] transition-colors">Cancel</button>
              <button onClick={handleSave} className="flex-1 py-2.5 rounded-lg bg-[#6D4AFE] text-white font-jakarta text-sm font-semibold hover:bg-[#4B3C8F] transition-colors">Save</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-[#1E1844]/40 z-50 flex items-center justify-center p-4" onClick={() => setDeleteConfirm(null)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-2xl flex flex-col gap-4" onClick={e => e.stopPropagation()}>
            <h2 className="font-jakarta font-bold text-lg text-[#1C1A23]">Delete User?</h2>
            <p className="font-jakarta text-sm text-[#484554]">This action cannot be undone. The user will be permanently removed.</p>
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
