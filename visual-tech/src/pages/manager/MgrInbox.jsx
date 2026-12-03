import { useState } from 'react';
import { Send } from 'lucide-react';

const initialMessages = [
  { id: 1, from: 'Riya Menon', avatar: 'RM', type: 'Task Update', message: 'TSK-001 (Refactor OAuth2 token refresh) has been moved to In Review.', time: '10 min ago', read: false },
  { id: 2, from: 'Karan Patel', avatar: 'KP', type: 'Assignment', message: 'I have accepted the assignment for TSK-005 (Docker layer cache optimization).', time: '45 min ago', read: false },
  { id: 3, from: 'Priya Nair', avatar: 'PN', type: 'Message', message: 'Could you clarify the acceptance criteria for TSK-003? The WebSocket spec is ambiguous.', time: '2 hr ago', read: true },
  { id: 4, from: 'System', avatar: 'SY', type: 'Alert', message: 'TSK-002 (Idempotent webhook retry queue) is now overdue. Assigned to Riya Menon.', time: '3 hr ago', read: true },
  { id: 5, from: 'Riya Menon', avatar: 'RM', type: 'Message', message: 'The GraphQL schema stitching tests are all passing. Ready for final review.', time: '1 day ago', read: true },
];

const typeColors = {
  'Task Update': 'bg-[#E8F8F2] text-[#136F50]',
  Assignment: 'bg-[#F0ECFF] text-[#4B3C8F]',
  Message: 'bg-[#EBF4FE] text-[#1E40AF]',
  Alert: 'bg-[#FDECEE] text-[#A8242F]',
};

export default function MgrInbox() {
  const [messages, setMessages] = useState(initialMessages);
  const [selected, setSelected] = useState(null);
  const [reply, setReply] = useState('');
  const [filter, setFilter] = useState('All');

  const types = ['All', 'Task Update', 'Assignment', 'Message', 'Alert'];
  const filtered = messages.filter(m => filter === 'All' || m.type === filter);
  const unread = messages.filter(m => !m.read).length;

  function openMessage(msg) {
    setSelected(msg);
    setMessages(ms => ms.map(m => m.id === msg.id ? { ...m, read: true } : m));
  }

  function sendReply() {
    if (!reply.trim()) return;
    setReply('');
  }

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-jakarta font-bold text-2xl text-[#252533]">Inbox</h1>
          <p className="font-jakarta text-sm text-[#6E6E7A] mt-1">Team messages and task notifications</p>
        </div>
        {unread > 0 && (
          <span className="px-3 py-1 rounded-full bg-[#FDECF4] text-[#9D1D5D] font-jakarta text-sm font-semibold tabular-nums">{unread} unread</span>
        )}
      </div>

      <div className="flex gap-2 flex-wrap">
        {types.map(t => (
          <button key={t} onClick={() => setFilter(t)} className={`px-3 py-1.5 rounded-lg font-jakarta text-xs font-semibold transition-colors ${filter === t ? 'bg-[#6554E8] text-white' : 'bg-white border border-[#ECECF1] text-[#6E6E7A] hover:bg-[#F0ECFF]'}`}>{t}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Message list */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-[#ECECF1] flex flex-col divide-y divide-[#ECECF1]">
          {filtered.map(msg => (
            <button
              key={msg.id}
              onClick={() => openMessage(msg)}
              className={`w-full text-left p-4 flex items-start gap-3 hover:bg-[#F9F9FB] transition-colors ${selected?.id === msg.id ? 'bg-[#F0ECFF]' : ''}`}
            >
              <span className="w-9 h-9 rounded-full bg-[#F0ECFF] text-[#6554E8] font-jakarta text-xs font-bold flex items-center justify-center shrink-0">{msg.avatar}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-jakarta text-sm font-semibold text-[#252533] truncate">{msg.from}</span>
                  <span className="font-jakarta text-[11px] text-[#6E6E7A] shrink-0">{msg.time}</span>
                </div>
                <span className={`inline-block px-2 py-0.5 rounded-full font-jakarta text-[10px] font-semibold mt-0.5 ${typeColors[msg.type]}`}>{msg.type}</span>
                <p className="font-jakarta text-xs text-[#6E6E7A] mt-1 line-clamp-2">{msg.message}</p>
              </div>
              {!msg.read && <span className="w-2 h-2 rounded-full bg-[#EB4D9B] shrink-0 mt-1.5" />}
            </button>
          ))}
          {filtered.length === 0 && <p className="py-12 text-center font-jakarta text-sm text-[#6E6E7A]">No messages.</p>}
        </div>

        {/* Message detail */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-[#ECECF1] flex flex-col">
          {selected ? (
            <>
              <div className="p-5 border-b border-[#ECECF1]">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#F0ECFF] text-[#6554E8] font-jakarta text-sm font-bold flex items-center justify-center">{selected.avatar}</span>
                  <div>
                    <p className="font-jakarta font-semibold text-[#252533]">{selected.from}</p>
                    <p className="font-jakarta text-xs text-[#6E6E7A]">{selected.time}</p>
                  </div>
                  <span className={`ml-auto px-2.5 py-0.5 rounded-full font-jakarta text-[11px] font-semibold ${typeColors[selected.type]}`}>{selected.type}</span>
                </div>
              </div>
              <div className="flex-1 p-5">
                <p className="font-jakarta text-sm text-[#252533] leading-relaxed">{selected.message}</p>
              </div>
              {selected.type === 'Message' && (
                <div className="p-4 border-t border-[#ECECF1] flex gap-2">
                  <input
                    value={reply}
                    onChange={e => setReply(e.target.value)}
                    placeholder="Type a reply..."
                    className="flex-1 px-3 py-2 rounded-lg border border-[#ECECF1] font-jakarta text-sm text-[#252533] placeholder:text-[#6E6E7A] focus:outline-none focus:ring-2 focus:ring-[#6554E8]/20 focus:border-[#6554E8]"
                    onKeyDown={e => e.key === 'Enter' && sendReply()}
                  />
                  <button onClick={sendReply} className="p-2.5 rounded-lg bg-[#6554E8] text-white hover:bg-[#4B3C8F] transition-colors">
                    <Send size={16} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center p-8">
              <span className="text-4xl">📬</span>
              <p className="font-jakarta font-semibold text-[#252533]">Select a message</p>
              <p className="font-jakarta text-sm text-[#6E6E7A]">Click on a message from the list to read it here.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
