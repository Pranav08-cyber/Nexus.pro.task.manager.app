import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { motion } from "motion/react";

interface AnalyticsChartProps {
  data: {
    name: string;
    tasks: number;
    efficiency: number;
  }[];
}

export function AnalyticsChart({ data }: AnalyticsChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 }}
      className="glass-card flex flex-col gap-6 p-6 rounded-[32px] lg:col-span-2"
    >
      <div className="flex items-center justify-between px-2">
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">Activity Volume</h3>
          <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Weekly task velocity</p>
        </div>
        <div className="flex gap-2">
            <div className="flex items-center gap-2 rounded-lg bg-blue-500/10 px-2 py-1 border border-blue-500/20">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <span className="text-[10px] font-bold text-blue-400 uppercase">Tasks</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-violet-500/10 px-2 py-1 border border-violet-500/20">
                <div className="h-2 w-2 rounded-full bg-violet-500" />
                <span className="text-[10px] font-bold text-violet-400 uppercase">Efficiency</span>
            </div>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorEfficiency" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: "#71717a", fontSize: 10, fontWeight: 600 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: "#71717a", fontSize: 10, fontWeight: 600 }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "#09090b", 
                border: "1px solid rgba(255,255,255,0.1)", 
                borderRadius: "16px",
                fontSize: "12px",
                color: "#fff"
              }}
              itemStyle={{ color: "#fff" }}
              cursor={{ stroke: '#ffffff20', strokeWidth: 1 }}
            />
            <Area 
              type="monotone" 
              dataKey="tasks" 
              stroke="#3b82f6" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorTasks)" 
            />
            <Area 
              type="monotone" 
              dataKey="efficiency" 
              stroke="#8b5cf6" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorEfficiency)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
