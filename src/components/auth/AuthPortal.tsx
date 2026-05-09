import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  User as UserIcon,
  ShieldCheck,
  Zap, 
  Sparkles, 
  Cpu
} from "lucide-react";
import { useAuth } from "../../lib/AuthContext";

const AVATARS = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
  "https://api.dicebear.com/7.x/pixel-art/svg?seed=John",
  "https://api.dicebear.com/7.x/bottts/svg?seed=Aneka",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Gizmo",
  "https://api.dicebear.com/7.x/big-smile/svg?seed=Lily"
];

export function AuthPortal() {
  const [view, setView] = useState<"landing" | "setup">("landing");
  const { createProfile, isLoading } = useAuth();
  
  const [name, setName] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);

  const handleFinishSetup = () => {
    if (!name.trim()) return;
    createProfile(name, selectedAvatar);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden select-none">
      {/* Cinematic Background */}
      <div className="absolute inset-0">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
      </div>

      <AnimatePresence mode="wait">
        {view === "landing" ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, filter: 'blur(20px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-center max-w-4xl px-6"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex justify-center mb-12"
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-blue-500 rounded-3xl blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
                <div className="relative h-24 w-24 bg-gradient-to-br from-white/10 to-transparent border border-white/20 rounded-[32px] flex items-center justify-center p-6 backdrop-blur-xl">
                  <Cpu className="text-white w-full h-full" strokeWidth={1} />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h1 className="text-7xl sm:text-9xl font-black tracking-tighter text-white mb-8 leading-[0.9]">
                NEXUS<span className="text-blue-500 text-base tracking-[1.5em] mt-2 ml-[1.5em] not-italic">PRO</span>
              </h1>
              
              <p className="text-zinc-400 text-xl sm:text-2xl font-light mb-16 max-w-xl mx-auto leading-relaxed">
                Decentralized neural workspace. Initialize your local identity.
              </p>
            </motion.div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col items-center justify-center gap-12"
            >
              <button
                onClick={() => setView("setup")}
                className="group relative px-10 py-5 bg-white text-black font-black uppercase tracking-[0.2em] text-sm rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(255,255,255,0.1)]"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Initiate Link <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-20 transition-opacity" />
              </button>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 1, duration: 2 }}
                className="text-zinc-400 text-[10px] uppercase tracking-[0.3em] font-black flex flex-col gap-2"
              >
                <span>Architected & Developed by Pranav Dandge</span>
                <span className="text-zinc-600 tracking-[0.1em]">© 2026 NEXUS PRO. ALL RIGHTS RESERVED.</span>
              </motion.div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="setup-portal"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="relative z-10 w-full max-w-lg px-6"
          >
            <div className="glass-panel p-8 sm:p-12 rounded-[48px] border-white/10 relative overflow-hidden group backdrop-blur-3xl shadow-2xl">
              <div className="text-center mb-10">
                <div className="h-14 w-14 bg-blue-500/10 rounded-2xl border border-blue-500/30 flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                  <UserIcon className="text-blue-500" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2 tracking-tight uppercase">
                  Neural Identity
                </h2>
                <p className="text-zinc-500 text-sm font-medium">
                  Establish your presence in the Nexus.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex flex-col items-center gap-4">
                  <span className="text-[10px] text-zinc-600 uppercase tracking-[0.2em] font-black">Select Avatar</span>
                  <div className="flex gap-4">
                    {AVATARS.map((url) => (
                      <button
                        key={url}
                        onClick={() => setSelectedAvatar(url)}
                        className={`w-12 h-12 rounded-full overflow-hidden ring-2 transition-all hover:scale-110 active:scale-95 ${
                          selectedAvatar === url ? "ring-blue-500 scale-110 shadow-lg shadow-blue-500/20" : "ring-white/10 opacity-40 hover:opacity-100"
                        }`}
                      >
                        <img src={url} alt="Avatar" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="relative group">
                    <input
                      type="text"
                      placeholder="ENTER NEURAL NAME"
                      value={name}
                      onChange={(e) => setName(e.target.value.toUpperCase())}
                      className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-6 text-white text-center text-lg placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-bold tracking-widest"
                    />
                  </div>

                  <button
                    onClick={handleFinishSetup}
                    disabled={!name.trim() || isLoading}
                    className="w-full h-14 bg-white text-black font-black uppercase tracking-[0.1em] text-xs rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 shadow-xl shadow-white/5 mt-4"
                  >
                    ESTABLISH LINK
                  </button>
                </div>
              </div>

              <div className="mt-14 pt-10 border-t border-white/5 flex justify-center gap-8">
                {[Sparkles, ShieldCheck, Zap].map((Icon, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 opacity-20 hover:opacity-100 transition-all cursor-help transform hover:scale-110">
                    <Icon size={20} className="text-white" strokeWidth={1.5} />
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={() => setView("landing")}
              className="mt-8 mx-auto flex items-center gap-2 text-[10px] text-zinc-600 hover:text-white transition-all uppercase tracking-widest font-bold w-full justify-center"
            >
              Abort sequence
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
