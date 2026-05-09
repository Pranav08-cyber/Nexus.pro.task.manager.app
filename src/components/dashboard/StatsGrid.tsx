import { motion } from "motion/react";
import { TrendingUp, CheckCircle2, Clock, Zap } from "lucide-react";
import { UserStats } from "../../types";
import { cn } from "../../lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: any;
  color: string;
  trend?: string;
  delay?: number;
}

function StatCard({ label, value, icon: Icon, color, trend, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-card relative overflow-hidden p-8 rounded-[32px] group"
    >
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{label}</span>
          <h3 className="text-4xl font-bold text-white tracking-tighter">{value}</h3>
          {trend && (
            <div className="mt-2 flex items-center gap-1 text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
               <TrendingUp size={12} />
               <span>{trend} increase</span>
            </div>
          )}
        </div>
        <div className={cn("relative flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg transition-transform group-hover:scale-110", color)}>
          <Icon size={24} className="text-white" />
        </div>
      </div>
      
      {/* Decorative background glow */}
      <div className={cn("absolute -right-10 -top-10 h-32 w-32 blur-[60px] opacity-20 transition-all group-hover:opacity-40", color.replace('bg-', 'bg-'))} />
    </motion.div>
  );
}

export function StatsGrid({ stats }: { stats: UserStats }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard 
        label="Tasks Completed" 
        value={stats.completedTasks} 
        icon={CheckCircle2} 
        color="bg-blue-600" 
        trend="12%"
        delay={0.1}
      />
      <StatCard 
        label="Pending Tasks" 
        value={stats.pendingTasks} 
        icon={Clock} 
        color="bg-amber-600" 
        delay={0.2}
      />
      <StatCard 
        label="Completion Rate" 
        value={`${stats.completionRate}%`} 
        icon={Zap} 
        trend="5%"
        color="bg-emerald-600" 
        delay={0.3}
      />
      <StatCard 
        label="Focus Score" 
        value={stats.focusScore} 
        icon={TrendingUp} 
        color="bg-violet-600" 
        delay={0.4}
      />
    </div>
  );
}
