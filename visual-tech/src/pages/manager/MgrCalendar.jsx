import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const EVENTS = {
  4: [{ label: 'TSK-001 Due', color: 'bg-[#FDECEE] text-[#A8242F]' }],
  9: [{ label: 'CI/CD Deadline', color: 'bg-[#F0ECFF] text-[#4B3C8F]' }],
  12: [{ label: 'TSK-006 Due', color: 'bg-[#E8F8F2] text-[#136F50]' }],
  15: [{ label: 'Auth Core Deadline', color: 'bg-[#EBF4FE] text-[#1E40AF]' }],
  20: [{ label: 'CI/CD Milestone', color: 'bg-[#FEF3C7] text-[#78350F]' }],
};

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function MgrCalendar() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  function prev() { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); }
  function next() { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); }

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <>
      <div>
        <h1 className="font-jakarta font-bold text-2xl text-[#252533]">Calendar</h1>
        <p className="font-jakarta text-sm text-[#6E6E7A] mt-1">Project deadlines, milestones and team schedules</p>
      </div>

      <div className="bg-white rounded-xl border border-[#ECECF1] p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-jakarta font-semibold text-lg text-[#252533]">{MONTHS[month]} {year}</h2>
          <div className="flex gap-2">
            <button onClick={prev} className="p-2 rounded-lg border border-[#ECECF1] text-[#6E6E7A] hover:bg-[#F0ECFF] hover:text-[#6554E8] transition-colors"><ChevronLeft size={16} /></button>
            <button onClick={next} className="p-2 rounded-lg border border-[#ECECF1] text-[#6E6E7A] hover:bg-[#F0ECFF] hover:text-[#6554E8] transition-colors"><ChevronRight size={16} /></button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {DAYS.map(d => (
            <div key={d} className="py-2 text-center font-jakarta text-xs font-semibold text-[#6E6E7A]">{d}</div>
          ))}
          {cells.map((day, i) => {
            const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
            const events = day ? EVENTS[day] || [] : [];
            return (
              <div key={i} className={`min-h-[72px] p-1.5 rounded-lg border transition-colors ${day ? 'border-[#ECECF1] hover:bg-[#F9F9FB]' : 'border-transparent'} ${isToday ? 'bg-[#F0ECFF] border-[#6554E8]' : ''}`}>
                {day && (
                  <>
                    <span className={`font-jakarta text-xs font-semibold ${isToday ? 'text-[#6554E8]' : 'text-[#252533]'}`}>{day}</span>
                    <div className="flex flex-col gap-0.5 mt-1">
                      {events.map((ev, ei) => (
                        <span key={ei} className={`block px-1.5 py-0.5 rounded font-jakarta text-[10px] font-semibold truncate ${ev.color}`}>{ev.label}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#ECECF1] p-5 flex flex-col gap-3">
        <h2 className="font-jakarta font-semibold text-[#252533]">Upcoming Events</h2>
        <div className="flex flex-col gap-2">
          {Object.entries(EVENTS).map(([day, evs]) =>
            evs.map((ev, i) => (
              <div key={`${day}-${i}`} className="flex items-center gap-3 p-3 rounded-lg bg-[#F9F9FB]">
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-jakarta text-xs font-bold ${ev.color}`}>{day}</span>
                <span className="font-jakarta text-sm text-[#252533]">{ev.label}</span>
                <span className="ml-auto font-jakarta text-xs text-[#6E6E7A]">Dec {day}, 2026</span>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
