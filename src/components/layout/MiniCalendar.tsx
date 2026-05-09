import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/utils";

export function MiniCalendar() {
  const [currentDate, setCurrentDate] = React.useState(new Date());

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const days = Array.from({ length: daysInMonth(year, month) }, (_, i) => i + 1);
  const startDay = firstDayOfMonth(year, month);

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const isToday = (day: number) => {
    const today = new Date();
    return today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
  };

  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  return (
    <div className="px-4 py-4 mt-2 bg-white/[0.02] border border-white/5 rounded-2xl mx-2">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
          {monthName} {year}
        </h4>
        <div className="flex gap-1">
          <button onClick={prevMonth} className="p-1 hover:bg-white/5 rounded-lg text-zinc-600 hover:text-white transition-colors">
            <ChevronLeft size={14} />
          </button>
          <button onClick={nextMonth} className="p-1 hover:bg-white/5 rounded-lg text-zinc-600 hover:text-white transition-colors">
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 gap-1 text-center">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
          <div key={`header-${i}`} className="text-[8px] font-bold text-zinc-700 pb-1">
            {day}
          </div>
        ))}
        {Array.from({ length: startDay }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {days.map((day) => (
          <div 
            key={day} 
            className={cn(
              "text-[9px] h-6 w-full flex items-center justify-center rounded-lg transition-all",
              isToday(day) 
                ? "bg-blue-500 text-white font-black shadow-[0_0_10px_rgba(59,130,246,0.3)]" 
                : "text-zinc-500 hover:bg-white/5"
            )}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}
