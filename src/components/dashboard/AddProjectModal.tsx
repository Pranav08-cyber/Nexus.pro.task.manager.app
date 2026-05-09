import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, X, LayoutGrid, Globe, Loader2 } from "lucide-react";
import { cn } from "../../lib/utils";

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (name: string, domain: string) => Promise<void>;
}

export function AddProjectModal({ isOpen, onClose, onAdd }: AddProjectModalProps) {
  const [name, setName] = useState("");
  const [domain, setDomain] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    try {
      await onAdd(name, domain);
      setName("");
      setDomain("");
      onClose();
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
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
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
              
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-purple-500/10 text-purple-400 border border-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                        <LayoutGrid size={28} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">New Project</h2>
                        <p className="text-sm text-zinc-500">Initialize a logical mission container</p>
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
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 ml-4">Project Name</label>
                  <input
                    type="text"
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Project Orion"
                    className="w-full rounded-[24px] bg-white/5 border border-white/10 p-5 text-lg text-white outline-none focus:bg-white/10 focus:border-purple-500/50 transition-all placeholder:text-zinc-800 font-medium"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 ml-4">Domain / Scope (Optional)</label>
                  <div className="relative">
                    <Globe size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500" />
                    <input
                      type="text"
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      placeholder="e.g. web-app, backend, research"
                      className="w-full rounded-[24px] bg-white/5 border border-white/10 p-5 pl-14 text-sm text-white outline-none focus:bg-white/10 focus:border-purple-500/50 transition-all placeholder:text-zinc-800 font-medium"
                    />
                  </div>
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
                  <div className="absolute inset-0 bg-purple-500 opacity-0 group-hover:opacity-10 transition-opacity" />
                  {isSubmitting ? (
                    <Loader2 size={24} className="animate-spin" />
                  ) : (
                    <>
                      <Plus size={20} />
                      <span>Establish Project</span>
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
