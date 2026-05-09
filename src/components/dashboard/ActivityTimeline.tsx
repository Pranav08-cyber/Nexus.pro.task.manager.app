import { motion } from "motion/react";
import { Plus, Check, Trash2, Edit3, Clock } from "lucide-react";
import { Activity } from "../../types";
import { cn } from "../../lib/utils";
import { formatDistanceToNow } from "date-fns";

interface ActivityTimelineProps {
  activities: Activity[];
}

const activityIcons = {
  create: { icon: Plus, bgColor: "bg-blue-500/10", textColor: "text-blue-400", label: "created" },
  complete: { icon: Check, bgColor: "bg-emerald-500/10", textColor: "text-emerald-400", label: "completed" },
  delete: { icon: Trash2, bgColor: "bg-rose-500/10", textColor: "text-rose-400", label: "removed" },
  edit: { icon: Edit3, bgColor: "bg-amber-500/10", textColor: "text-amber-400", label: "modified" },
};

export function ActivityTimeline({ activities }: ActivityTimelineProps) {
  return (
    <div className="glass-card h-full flex flex-col gap-6 p-6 rounded-[32px]">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-lg font-bold text-white tracking-tight">Activity Feed</h3>
        <span className="rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Live</span>
      </div>

      <div className="relative flex-1 overflow-y-auto pr-2 space-y-6">
        {/* Timeline Line */}
        <div className="absolute left-5 top-0 bottom-0 w-[1px] bg-white/5" />

        {activities.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
             <div className="h-12 w-12 rounded-full bg-zinc-900 flex items-center justify-center mb-4 text-zinc-700">
               <Clock size={24} />
             </div>
             <p className="text-sm font-bold text-zinc-600 uppercase tracking-widest">No activities yet</p>
          </div>
        ) : (
          activities.map((activity, idx) => {
            const config = activityIcons[activity.type];
            const Icon = config.icon;
            
            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="relative z-10 flex gap-4"
              >
                <div className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-white/5 shadow-lg",
                  config.bgColor, config.textColor
                )}>
                  <Icon size={18} />
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className="text-sm font-medium text-zinc-400">
                    <span className="text-white font-bold">{config.label.charAt(0).toUpperCase() + config.label.slice(1)}</span> task
                    <span className="text-white font-bold mx-1">"{activity.taskTitle}"</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">
                    {formatDistanceToNow(activity.timestamp)} ago
                  </span>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
