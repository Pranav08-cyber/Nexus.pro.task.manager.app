import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, RotateCcw, Zap, Coffee, Target, Brain, ArrowRight } from "lucide-react";
import { cn } from "../../lib/utils";

const PRESETS = [
  { id: "classic", label: "Classic", work: 25, break: 5, icon: Zap, description: "Focus sprint" },
  { id: "deep", label: "Deep Work", work: 50, break: 10, icon: Brain, description: "Deep concentration" },
  { id: "quick", label: "Quick Sprint", work: 15, break: 5, icon: Target, description: "Small tasks" },
];

export function PomodoroTimer() {
  const [activePreset, setActivePreset] = useState(PRESETS[0]);
  const [timeLeft, setTimeLeft] = useState(activePreset.work * 60);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalTime = (isBreak ? activePreset.break : activePreset.work) * 60;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleComplete();
    } else {
        if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const handleComplete = () => {
    setIsActive(false);
    if (!isBreak) {
      setIsBreak(true);
      setTimeLeft(activePreset.break * 60);
      // Optional: Play sound or notification
    } else {
      setIsBreak(false);
      setTimeLeft(activePreset.work * 60);
    }
  };

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setIsBreak(false);
    setTimeLeft(activePreset.work * 60);
  };

  const handlePresetSelect = (preset: typeof PRESETS[0]) => {
    setActivePreset(preset);
    setIsActive(false);
    setIsBreak(false);
    setTimeLeft(preset.work * 60);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="glass-card p-10 rounded-[48px] relative overflow-hidden flex flex-col items-center justify-center min-h-[500px]">
      {/* Background Effect */}
      <div className={cn(
        "absolute -top-20 -right-20 w-80 h-80 rounded-full blur-[100px] transition-all duration-1000",
        isBreak ? "bg-emerald-500/10" : "bg-blue-500/10 animate-pulse"
      )} />

      <div className="relative z-10 w-full flex flex-col md:flex-row gap-12 items-center">
        {/* Left Side: Presets */}
        <div className="flex flex-col gap-4 w-full md:w-64">
           <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 mb-2">Interval Presets</h3>
           {PRESETS.map((p) => {
             const Icon = p.icon;
             return (
               <button
                 key={p.id}
                 onClick={() => handlePresetSelect(p)}
                 className={cn(
                   "group flex flex-col gap-1 p-4 rounded-3xl border transition-all text-left",
                   activePreset.id === p.id 
                    ? "bg-white/10 border-white/20 shadow-xl" 
                    : "border-transparent text-zinc-500 hover:bg-white/5"
                 )}
               >
                 <div className="flex items-center gap-3">
                   <Icon size={16} className={cn(activePreset.id === p.id ? "text-blue-400" : "text-zinc-600")} />
                   <span className={cn("text-sm font-bold uppercase tracking-wider", activePreset.id === p.id ? "text-white" : "")}>
                     {p.label}
                   </span>
                 </div>
                 <span className="text-[10px] font-medium opacity-60 ml-7">{p.work}/{p.break} Protocol</span>
               </button>
             );
           })}

           <div className="mt-8 p-6 bg-white/[0.02] border border-white/5 rounded-3xl">
              <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-3">Protocol Rules</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-[10px] font-medium text-zinc-500">
                  <div className="h-1 w-1 rounded-full bg-blue-500" />
                  <span>No interruptions allowed</span>
                </li>
                <li className="flex items-center gap-2 text-[10px] font-medium text-zinc-500">
                  <div className="h-1 w-1 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.4)]" />
                  <span className="text-zinc-400">If broken, you must restart</span>
                </li>
                <li className="flex items-center gap-2 text-[10px] font-medium text-zinc-500">
                  <div className="h-1 w-1 rounded-full bg-blue-500" />
                  <span>Always protect the break</span>
                </li>
              </ul>
           </div>
        </div>

        {/* Center/Right: Main Timer Display */}
        <div className="flex-1 flex flex-col items-center">
            <div className="relative h-64 w-64 sm:h-80 sm:w-80 flex items-center justify-center">
               <svg className="absolute inset-0 w-full h-full -rotate-90">
                 <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="2" fill="transparent" className="text-white/5" />
                 <motion.circle 
                   cx="50%" 
                   cy="50%" 
                   r="45%" 
                   stroke="currentColor" 
                   strokeWidth="8" 
                   fill="transparent" 
                   strokeDasharray="283"
                   animate={{ strokeDashoffset: 283 - (283 * progress / 100) }}
                   className={cn(isBreak ? "text-emerald-500" : "text-blue-500")}
                   strokeLinecap="round" 
                 />
               </svg>

               <div className="text-center">
                 <motion.div 
                   key={isBreak ? "break" : "work"}
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className={cn(
                     "flex items-center justify-center gap-2 mb-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.3em]",
                     isBreak ? "bg-emerald-500/10 text-emerald-400" : "bg-blue-500/10 text-blue-400"
                   )}
                 >
                   {isBreak ? <Coffee size={12} /> : <Zap size={12} />}
                   <span>{isBreak ? "Rest Mode" : "Focus Flow"}</span>
                 </motion.div>
                 <h2 className="text-7xl sm:text-8xl font-black text-white tracking-tighter tabular-nums">
                   {formatTime(timeLeft)}
                 </h2>
               </div>
            </div>

            <div className="flex items-center gap-6 mt-12">
               <motion.button
                 whileHover={{ scale: 1.1 }}
                 whileTap={{ scale: 0.9 }}
                 onClick={resetTimer}
                 className="h-14 w-14 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-zinc-500 hover:text-white transition-all shadow-xl"
               >
                 <RotateCcw size={24} />
               </motion.button>
               
               <motion.button
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 onClick={toggleTimer}
                 className={cn(
                   "h-20 w-48 flex items-center justify-center gap-4 rounded-3xl font-black uppercase tracking-widest text-white shadow-2xl transition-all",
                   isActive 
                    ? "bg-zinc-800 shadow-zinc-900/50" 
                    : "bg-white text-black shadow-white/10"
                 )}
               >
                 {isActive ? (
                   <>
                     <Pause size={28} fill="currentColor" />
                     <span>Pause</span>
                   </>
                 ) : (
                   <>
                     <Play size={28} fill="currentColor" className="ml-1" />
                     <span>Initiate</span>
                   </>
                 )}
               </motion.button>

               <div className="w-14" /> {/* Spacer for balance */}
            </div>
        </div>
      </div>
    </div>
  );
}
