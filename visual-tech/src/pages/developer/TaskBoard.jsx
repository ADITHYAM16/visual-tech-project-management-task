import { useState } from 'react';
import { MOCK_TASKS } from '../../utils/constants';
import { MoreHorizontal } from 'lucide-react';

const COLUMNS = ['Pending', 'In Progress', 'In Review', 'Completed'];

const colStyles = {
  Pending: { header: 'bg-[#C9C9EF]', dot: 'bg-[#6554E8]', card: 'border-[#C9C9EF]' },
  'In Progress': { header: 'bg-[#A9DDD6]', dot: 'bg-[#073B3B]', card: 'border-[#A9DDD6]' },
  'In Review': { header: 'bg-[#F2BFC8]', dot: 'bg-[#B3261E]', card: 'border-[#F2BFC8]' },
  Completed: { header: 'bg-[#D8EFB7]', dot: 'bg-[#1F6E4A]', card: 'border-[#D8EFB7]' },
};

const priorityColors = {
  High: 'text-[#B3261E] bg-[#FFEDEA]',
  Medium: 'text-[#8C5A00] bg-[#FFF3CD]',
  Low: 'text-[#1F6E4A] bg-[#D8EFB7]',
};

// Allowed transitions: developer can only move forward
const ALLOWED_NEXT = {
  Pending: ['In Progress'],
  'In Progress': ['In Review'],
  'In Review': ['Completed'],
  Completed: [],
};

export default function TaskBoard() {
  const [tasks, setTasks] = useState(MOCK_TASKS.filter(t => t.status !== 'Overdue'));
  const [dragging, setDragging] = useState(null);

  function onDragStart(taskId) { setDragging(taskId); }
  function onDragOver(e) { e.preventDefault(); }

  function onDrop(col) {
    if (!dragging) return;
    const task = tasks.find(t => t.id === dragging);
    if (!task) return;
    if (ALLOWED_NEXT[task.status]?.includes(col) || task.status === col) {
      setTasks(ts => ts.map(t => t.id === dragging ? { ...t, status: col } : t));
    }
    setDragging(null);
  }

  function moveTask(taskId, direction) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    const currentIdx = COLUMNS.indexOf(task.status);
    const nextIdx = direction === 'forward' ? currentIdx + 1 : currentIdx - 1;
    if (nextIdx < 0 || nextIdx >= COLUMNS.length) return;
    setTasks(ts => ts.map(t => t.id === taskId ? { ...t, status: COLUMNS[nextIdx] } : t));
  }

  return (
    <>
      <div>
        <h1 className="font-wix font-bold text-[28px] text-[#183B3B]">Task Board</h1>
        <p className="font-instrument text-sm text-[#516261] mt-1">Drag tasks between columns or use the arrow buttons to update status</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
        {COLUMNS.map(col => {
          const colTasks = tasks.filter(t => t.status === col);
          const styles = colStyles[col];
          return (
            <div
              key={col}
              onDragOver={onDragOver}
              onDrop={() => onDrop(col)}
              className="flex flex-col gap-3 min-h-[200px]"
            >
              {/* Column header */}
              <div className={`flex items-center justify-between px-3 py-2 rounded-xl ${styles.header}`}>
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${styles.dot}`} />
                  <span className="font-wix font-semibold text-sm text-[#183B3B]">{col}</span>
                </div>
                <span className="font-instrument text-xs font-semibold text-[#073B3B] bg-white/60 px-2 py-0.5 rounded-full tabular-nums">{colTasks.length}</span>
              </div>

              {/* Task cards */}
              <div className="flex flex-col gap-2">
                {colTasks.map(task => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={() => onDragStart(task.id)}
                    className={`bg-white rounded-xl border-l-4 ${styles.card} border border-[#D4E6E5] p-3.5 flex flex-col gap-2.5 cursor-grab active:cursor-grabbing dev-card-shadow hover:-translate-y-0.5 transition-transform duration-150`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-instrument text-sm font-semibold text-[#183B3B] leading-snug">{task.title}</p>
                      <button className="text-[#516261] hover:text-[#183B3B] shrink-0"><MoreHorizontal size={14} /></button>
                    </div>
                    <p className="font-instrument text-xs text-[#516261]">{task.project}</p>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2 py-0.5 rounded-full font-instrument text-[10px] font-semibold ${priorityColors[task.priority]}`}>{task.priority}</span>
                      <span className="font-instrument text-[11px] text-[#516261] tabular-nums">{task.due}</span>
                    </div>
                    {/* Move buttons */}
                    <div className="flex gap-1.5 pt-1 border-t border-[#D4E6E5]">
                      {COLUMNS.indexOf(task.status) > 0 && (
                        <button onClick={() => moveTask(task.id, 'back')} className="flex-1 py-1 rounded-lg bg-[#EAF5F2] text-[#073B3B] font-instrument text-[10px] font-semibold hover:bg-[#D4E6E5] transition-colors">← Back</button>
                      )}
                      {COLUMNS.indexOf(task.status) < COLUMNS.length - 1 && (
                        <button onClick={() => moveTask(task.id, 'forward')} className="flex-1 py-1 rounded-lg bg-[#073B3B] text-white font-instrument text-[10px] font-semibold hover:bg-[#183B3B] transition-colors">Forward →</button>
                      )}
                    </div>
                  </div>
                ))}
                {colTasks.length === 0 && (
                  <div className="border-2 border-dashed border-[#D4E6E5] rounded-xl p-6 text-center">
                    <p className="font-instrument text-xs text-[#516261]">Drop tasks here</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
