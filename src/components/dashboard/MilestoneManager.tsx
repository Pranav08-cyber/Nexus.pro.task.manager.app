import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, CheckCircle2, Circle, Trash2, Loader2, Flag } from "lucide-react";
import { useMilestones } from "../../hooks/useTasks";
import { cn } from "../../lib/utils";

interface MilestoneManagerProps {
  projectId: string;
  userId: string;
}

export function MilestoneManager({ projectId, userId }: MilestoneManagerProps) {
  const { milestones, addMilestone, toggleMilestone, deleteMilestone, isLoading } = useMilestones(projectId, userId);
  const [newMilestone, setNewMilestone] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!newMilestone.trim()) return;
    setIsAdding(true);
    await addMilestone(newMilestone.trim());
    setNewMilestone("");
    setIsAdding(false);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center p-4">
        <Loader2 className="animate-spin text-zinc-600" size={20} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flag size={14} className="text-purple-400" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">Internal Milestones</span>
        </div>
        <span className="text-[10px] font-bold text-zinc-600">{milestones.filter(m => m.completed).length}/{milestones.length} RECTIFIED</span>
      </div>

      <div className="space-y-2 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {milestones.map((milestone) => (
            <motion.div
              key={milestone.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex items-center justify-between group/item p-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all"
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleMilestone(milestone.id, milestone.completed)}
                  className="text-zinc-600 hover:text-white transition-colors"
                >
                  {milestone.completed ? (
                    <CheckCircle2 size={16} className="text-emerald-500" />
                  ) : (
                    <Circle size={16} />
                  )}
                </button>
                <span className={cn(
                  "text-xs font-medium transition-all",
                  milestone.completed ? "text-zinc-600 line-through" : "text-zinc-300"
                )}>
                  {milestone.title}
                </span>
              </div>
              <button
                onClick={() => deleteMilestone(milestone.id)}
                className="opacity-0 group-hover/item:opacity-100 p-1 text-zinc-700 hover:text-red-500 transition-all"
              >
                <Trash2 size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {milestones.length === 0 && (
          <p className="text-[10px] text-zinc-700 italic text-center py-4">No achievements logged yet.</p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={newMilestone}
          onChange={(e) => setNewMilestone(e.target.value)}
          placeholder="New milestone..."
          className="flex-1 bg-white/5 border border-white/5 rounded-lg px-3 py-1.5 text-xs text-white outline-none focus:border-purple-500/30 transition-all"
        />
        <button
          type="submit"
          disabled={isAdding || !newMilestone.trim()}
          className="p-1.5 rounded-lg bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-all disabled:opacity-50"
        >
          {isAdding ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
        </button>
      </form>
    </div>
  );
}
