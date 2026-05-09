import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { User, Camera, ArrowRight, CheckCircle2, Sparkles, Target, Rocket } from "lucide-react";
import { useAuth } from "../../lib/AuthContext";
import { cn } from "../../lib/utils";

export function OnboardingFlow() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("https://api.dicebear.com/7.x/avataaars/svg?seed=Felix");
  const { completeOnboarding, user } = useAuth();

  const handleComplete = async () => {
    if (!name) return;
    await completeOnboarding({ 
      fullName: name,
      avatar: avatar,
      isOnboarded: true 
    });
  };

  const avatars = [
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Luna",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Nova",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Zero",
  ];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black overflow-hidden font-sans select-none">
      <div className="absolute inset-0">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 40, filter: 'blur(10px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: -40, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl px-6 text-center"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="w-24 h-24 bg-white/5 border border-white/10 rounded-[32px] flex items-center justify-center mx-auto mb-10 backdrop-blur-3xl shadow-2xl"
            >
              <User className="text-white w-12 h-12" strokeWidth={1} />
            </motion.div>
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-6xl font-black text-white mb-6 tracking-tighter"
            >
              IDENTIFY.
            </motion.h2>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-zinc-500 mb-16 text-xl font-medium"
            >
              Specify your primary callsign for Nexus synchronization.
            </motion.p>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <input
                type="text"
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter designation..."
                className="w-full bg-white/5 border-b-2 border-white/10 px-4 py-8 text-4xl font-bold text-center text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-zinc-800"
              />
            </motion.div>

            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              onClick={() => name && setStep(2)}
              disabled={!name}
              className="mt-20 group relative px-12 py-6 bg-white text-black font-black uppercase tracking-[0.3em] text-xs rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 disabled:opacity-20 shadow-[0_20px_50px_rgba(255,255,255,0.1)]"
            >
              <span className="relative z-10 flex items-center gap-4">
                Advance Sequence <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 40, filter: 'blur(10px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: -40, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl px-6 text-center"
          >
            <h2 className="text-6xl font-black text-white mb-6 tracking-tighter">VISUAL SYNC.</h2>
            <p className="text-zinc-500 mb-16 text-xl font-medium">Select your virtual representation within the neural workspace.</p>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20 max-w-2xl mx-auto">
              {avatars.map((url, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setAvatar(url)}
                  className={cn(
                    "relative aspect-square rounded-[48px] overflow-hidden border-2 transition-all duration-500 group",
                    avatar === url ? "border-blue-500 scale-110 ring-[12px] ring-blue-500/10 shadow-[0_0_40px_rgba(59,130,246,0.3)]" : "border-white/10 hover:border-white/20"
                  )}
                >
                  <img src={url} alt="Avatar" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-3" />
                  {avatar === url && (
                    <div className="absolute top-4 right-4 bg-blue-500 rounded-full p-2 shadow-xl border-4 border-black">
                      <CheckCircle2 size={24} className="text-white" />
                    </div>
                  )}
                </motion.button>
              ))}
            </div>

            <button
              onClick={() => setStep(3)}
              className="group relative px-12 py-6 bg-white text-black font-black uppercase tracking-[0.3em] text-xs rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl"
            >
              <span className="relative z-10 flex items-center gap-4">
                Confirm Identity <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: "circOut" }}
            className="relative z-10 w-full max-w-2xl px-6 text-center"
          >
            <motion.div
              initial={{ rotate: -180, scale: 0, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, type: "spring", damping: 15 }}
              className="w-40 h-40 bg-blue-500/10 border border-blue-500/30 rounded-[56px] flex items-center justify-center mx-auto mb-12 shadow-[0_0_50px_rgba(59,130,246,0.2)]"
            >
              <img src={avatar} alt="Selected profile" className="w-32 h-32" />
            </motion.div>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <h2 className="text-5xl font-black text-white mb-8 tracking-tighter leading-tight uppercase">
                Welcome to the Nexus, <br />
                <span className="text-blue-500">{name}.</span>
              </h2>
              <div className="glass-panel p-8 rounded-[32px] border-white/5 mb-20 max-w-lg mx-auto bg-white/[0.02]">
                <p className="text-zinc-500 text-lg leading-relaxed font-light italic">
                  "Your neural link is stable. Cognitive synchronization complete. All mission directives are now actionable."
                </p>
              </div>
            </motion.div>

            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              onClick={handleComplete}
              className="group relative w-full h-20 bg-white text-black font-black uppercase tracking-[0.4em] text-sm rounded-[32px] overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl"
            >
              <span className="relative z-10 flex items-center justify-center gap-6">
                Enter Interface <Sparkles size={24} />
              </span>
              <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-10 transition-opacity" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
