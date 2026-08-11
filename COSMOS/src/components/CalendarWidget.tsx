import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const CalendarWidget: React.FC<{ dragConstraints?: React.RefObject<HTMLElement> }> = ({ dragConstraints }) => {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year  = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDay  = new Date(year, month, 1).getDay();   // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  // Build 6×7 grid
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const isToday = (d: number | null) =>
    d !== null &&
    d === today.getDate() &&
    month === today.getMonth() &&
    year  === today.getFullYear();

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragConstraints={dragConstraints}
      className="w-56 rounded-2xl overflow-hidden bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/40 text-white select-none cursor-grab active:cursor-grabbing"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/5">
        <button onClick={prevMonth} className="p-1 rounded-lg hover:bg-white/10 transition-colors">
          <ChevronLeft size={14} />
        </button>
        <span className="text-sm font-semibold tracking-wide">
          {MONTHS[month]} {year}
        </span>
        <button onClick={nextMonth} className="p-1 rounded-lg hover:bg-white/10 transition-colors">
          <ChevronRight size={14} />
        </button>
      </div>

      {/* Day-of-week labels */}
      <div className="grid grid-cols-7 px-3 pt-2 pb-1">
        {DAYS.map(d => (
          <div key={d} className="text-center text-[10px] font-medium text-white/40 py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Date grid */}
      <div className="grid grid-cols-7 px-3 pb-3 gap-y-1">
        {cells.map((d, i) => (
          <div
            key={i}
            className={`h-7 w-7 mx-auto flex items-center justify-center rounded-full text-xs transition-colors
              ${d === null ? '' : 'cursor-pointer hover:bg-white/10'}
              ${isToday(d) ? 'bg-blue-500 text-white font-bold hover:bg-blue-400' : 'text-white/80'}
            `}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Today's date strip */}
      <div className="px-4 py-2 border-t border-white/10 bg-white/5 flex items-center justify-between">
        <span className="text-[10px] text-white/40 uppercase tracking-widest">Today</span>
        <span className="text-xs font-semibold text-white/80">
          {today.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
        </span>
      </div>
    </motion.div>
  );
};
