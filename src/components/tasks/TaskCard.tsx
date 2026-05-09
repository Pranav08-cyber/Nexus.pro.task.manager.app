import { motion } from "motion/react";
import { Check, Trash2, Clock, Calendar, AlertTriangle, Hash, Tag, MoreVertical, Play, Pause, Timer } from "lucide-react";
import { Task, Priority } from "../../types";
import { cn } from "../../lib/utils";
import { format } from "date-fns";

interface TaskCardProps {
  key?: string;
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleTimer: (id: string) => void;
}

const formatTime = (seconds: number) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  return `${m}m ${s}s`;
};

const priorityColors: Record<Priority, { bg: string, text: string, ring: string, glow: string }> = {
  low: { bg: "bg-emerald-500/10", text: "text-emerald-400", ring: "ring-emerald-500/20", glow: "shadow-emerald-500/10" },
  medium: { bg: "bg-blue-500/10", text: "text-blue-400", ring: "ring-blue-500/20", glow: "shadow-blue-500/10" },
  high: { bg: "bg-amber-500/10", text: "text-amber-400", ring: "ring-amber-500/20", glow: "shadow-amber-500/10" },
  urgent: { bg: "bg-rose-500/10", text: "text-rose-400", ring: "ring-rose-500/20", glow: "shadow-rose-500/10" },
};

export function TaskCard({ task, onToggle, onDelete, onToggleTimer }: TaskCardProps) {
  const pStyle = priorityColors[task.priority];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      className={cn(
        "bg-white/5 border border-white/10 p-5 group flex items-center gap-4 cursor-pointer hover:bg-white/[0.08] transition-all rounded-2xl relative overflow-hidden",
        task.completed && "opacity-80 bg-zinc-900/50 grayscale-[0.5]"
      )}
    >
      {task.completed && (
        <div className="absolute inset-0 pointer-events-none flex items-center px-12 opacity-20">
          <div className="w-full h-[2px] bg-white" />
        </div>
      )}
      {task.isTimerRunning && (
        <motion.div 
          layoutId={`active-glow-${task.id}`}
          className="absolute inset-0 bg-blue-500/5 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />
      )}
      
      <div className="flex-none">
        <button
          onClick={(e) => { e.stopPropagation(); onToggle(task.id); }}
          className={cn(
            "relative flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-300",
            task.completed 
              ? "bg-emerald-500/20 border-emerald-500/50" 
              : "border-white/20 hover:border-blue-400"
          )}
        >
          {task.completed && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <Check size={12} className="text-emerald-400 stroke-[3]" />
            </motion.div>
          )}
          {!task.completed && !task.isTimerRunning && (
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
          )}
          {!task.completed && task.isTimerRunning && (
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-2.5 h-2.5 rounded-full bg-blue-500" 
            />
          )}
        </button>
      </div>

      <div className="flex-1 flex flex-col gap-0.5">
        <h3 className={cn(
          "text-sm font-semibold text-white transition-all",
          task.completed && "line-through decoration-blue-500/50 decoration-2 text-zinc-500"
        )}>
          {task.title}
        </h3>
        <div className="flex items-center gap-2">
          <p className="text-[10px] uppercase font-bold tracking-widest text-gray-600">
            {task.category}
          </p>
          {task.timeSpent > 0 && (
            <div className="flex items-center gap-1 text-[10px] font-bold text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded">
              <Timer size={10} />
              {formatTime(task.timeSpent)}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {!task.completed && (
          <button
            onClick={(e) => { e.stopPropagation(); onToggleTimer(task.id); }}
            className={cn(
              "flex items-center justify-center h-8 w-8 rounded-full border border-white/10 transition-all",
              task.isTimerRunning 
                ? "bg-blue-500/20 text-blue-400 border-blue-500/30" 
                : "bg-white/5 text-zinc-500 hover:text-white"
            )}
          >
            {task.isTimerRunning ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
          </button>
        )}

        <span className={cn(
          "text-[10px] px-2 py-1 rounded-full border hidden sm:block",
          pStyle.bg, pStyle.text, pStyle.ring
        )}>
          {task.priority}
        </span>

        <button 
          onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
          className="opacity-0 group-hover:opacity-100 p-2 text-gray-500 hover:text-rose-400 transition-all rounded-lg hover:bg-rose-400/10"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </motion.div>
  );
}
