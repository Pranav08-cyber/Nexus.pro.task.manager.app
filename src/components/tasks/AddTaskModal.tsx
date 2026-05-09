import { useState, useRef, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, X, ListTodo, AlertCircle, Calendar, Hash, Loader2 } from "lucide-react";
import { Priority } from "../../types";
import { cn } from "../../lib/utils";

interface AddTaskModalProps {
  onAdd: (title: string, priority: Priority, category: string, description?: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function AddTaskModal({ onAdd, isOpen, onClose }: AddTaskModalProps) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [category, setCategory] = useState("Work");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    setIsSubmitting(true);
    // Simulate a brief premium feel processing
    setTimeout(() => {
        onAdd(title, priority, category, description);
        setTitle("");
        setPriority("medium");
        setCategory("Work");
        setDescription("");
        setIsSubmitting(false);
        onClose();
    }, 400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            className="fixed inset-0 z-50 flex items-start justify-center p-6 pt-[5vh] overflow-y-auto"
          >
            <div className="w-full max-w-xl bg-zinc-950 overflow-hidden rounded-[48px] p-10 shadow-[0_50px_100px_rgba(0,0,0,0.8)] border border-white/10 relative">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
              
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-blue-500/10 text-blue-400 border border-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                        <Plus size={28} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">Create New Task</h2>
                        <p className="text-sm text-zinc-500">Initialize a new mission directive</p>
                    </div>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-full p-3 text-zinc-500 hover:bg-white/5 hover:text-white transition-all transform hover:rotate-90"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 ml-4">Task Title</label>
                  <input
                    ref={inputRef}
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="E.g. Analyze neural feedback loops"
                    className="w-full rounded-[24px] bg-white/5 border border-white/10 p-5 text-lg text-white outline-none focus:bg-white/10 focus:border-blue-500/50 transition-all placeholder:text-zinc-800 font-medium"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 ml-4">Priority</label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as Priority)}
                      className="w-full rounded-[24px] bg-white/5 border border-white/10 p-5 text-sm text-white outline-none focus:bg-white/10 focus:border-blue-500/50 transition-all appearance-none cursor-pointer"
                    >
                      <option value="low" className="bg-zinc-900">Low</option>
                      <option value="medium" className="bg-zinc-900">Medium</option>
                      <option value="high" className="bg-zinc-900">High</option>
                      <option value="urgent" className="bg-zinc-900">Urgent</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 ml-4">Category</label>
                    <input
                      type="text"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="Work, Personal..."
                      className="w-full rounded-[24px] bg-white/5 border border-white/10 p-5 text-sm text-white outline-none focus:bg-white/10 focus:border-blue-500/50 transition-all placeholder:text-zinc-800 font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 ml-4">Notes (Optional)</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Add operational details..."
                    rows={4}
                    className="w-full rounded-[24px] bg-white/5 border border-white/10 p-5 text-sm text-white outline-none focus:bg-white/10 focus:border-blue-500/50 transition-all resize-none placeholder:text-zinc-800 font-medium"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  className={cn(
                    "w-full h-18 rounded-[24px] bg-white text-black font-black uppercase tracking-[0.2em] text-sm shadow-2xl transition-all flex items-center justify-center gap-3 overflow-hidden group relative",
                    isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                  )}
                >
                  <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-10 transition-opacity" />
                  {isSubmitting ? (
                    <Loader2 size={24} className="animate-spin" />
                  ) : (
                    <>
                      <Plus size={20} />
                      <span>Initialize Directive</span>
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
