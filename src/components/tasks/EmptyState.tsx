import { motion } from "motion/react";
import { ClipboardList, Sparkles } from "lucide-react";

export function EmptyState({ onAction }: { onAction: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-32 text-center"
    >
      <div className="group relative mb-8">
        <div className="absolute -inset-4 rounded-full bg-blue-500/20 blur-2xl group-hover:bg-blue-500/30 transition-all opacity-50" />
        <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-zinc-900 border border-white/5 shadow-2xl transition-transform duration-500 group-hover:rotate-12">
          <ClipboardList size={48} className="text-blue-500" />
        </div>
      </div>
      
      <h3 className="mb-2 text-2xl font-black text-white tracking-tighter uppercase sm:text-3xl">Workspace Identity: Clear</h3>
      <p className="mb-10 max-w-sm text-zinc-500 font-medium">
        You haven't initialized any missions yet. Start contributing to your zenith by creating your first task.
      </p>

      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={onAction}
        className="group relative flex items-center gap-3 rounded-full bg-white px-8 py-4 font-black uppercase tracking-widest text-black shadow-[0_20px_50px_rgba(255,255,255,0.1)] transition-all hover:shadow-[0_20px_50px_rgba(255,255,255,0.2)]"
      >
        <Sparkles size={20} className="text-blue-600 group-hover:animate-pulse" />
        <span>Initialize First Mission</span>
      </motion.button>
    </motion.div>
  );
}
