import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { Sidebar, Navbar } from "./components/layout/Shell";
import { StatsGrid } from "./components/dashboard/StatsGrid";
import { AnalyticsChart } from "./components/dashboard/AnalyticsChart";
import { PomodoroTimer } from "./components/dashboard/PomodoroTimer";
import { TaskCard } from "./components/tasks/TaskCard";
import { AddTaskModal } from "./components/tasks/AddTaskModal";
import { AddProjectModal } from "./components/dashboard/AddProjectModal";
import { MilestoneManager } from "./components/dashboard/MilestoneManager";
import { EmptyState } from "./components/tasks/EmptyState";
import { useTasks, useProjects } from "./hooks/useTasks";
import { ListTodo, Filter, ArrowUpDown, LayoutGrid, List as ListIcon, Timer, Pause, Loader2, Plus, X } from "lucide-react";
import { cn } from "./lib/utils";
import { Task } from "./types";
import { useAuth } from "./lib/AuthContext";
import { AuthPortal } from "./components/auth/AuthPortal";

export default function App() {
  const { user, isLoading: authLoading } = useAuth();
  const { tasks, activities, stats, addTask, toggleTask, deleteTask, toggleTimer } = useTasks(user?.id);
  const { projects, addProject, deleteProject } = useProjects(user?.id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [activeTab, setActiveTab] = useState<'dashboard' | 'tasks' | 'pomodoro' | 'productivity' | 'projects'>("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('nexus-theme');
    return (saved === 'light' || saved === 'dark') ? saved : 'dark';
  });

  useEffect(() => {
    document.title = "Nexus Pro Task Manager";
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('nexus-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!user || !user.isOnboarded) return;

      // Search shortcut: 'f'
      // New task shortcut: 'n'
      const isTyping = ['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName) || (e.target as HTMLElement).isContentEditable;
      
      if (!isTyping) {
        if (e.key.toLowerCase() === 'f') {
          e.preventDefault();
          document.querySelector<HTMLInputElement>('input[placeholder*="Search"]')?.focus();
        }
        
        if (e.key.toLowerCase() === 'n') {
          e.preventDefault();
          setIsModalOpen(true);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [user]);

  const activeTask = useMemo(() => tasks.find(t => t.isTimerRunning && !t.completed), [tasks]);

  const dashboardTasks = useMemo<Task[]>(() => {
    return [...tasks].sort((a, b) => b.createdAt - a.createdAt).slice(0, 8);
  }, [tasks]);

  const filteredTasks = useMemo<Task[]>(() => {
    return tasks
      .filter((t) => {
        const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             t.category.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filter === "all" ? true : filter === "completed" ? t.completed : !t.completed;
        return matchesSearch && matchesFilter;
      });
  }, [tasks, searchQuery, filter]);

  if (authLoading) {
    return (
      <div className="fixed inset-0 bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <Loader2 className="text-blue-500" size={40} />
          </motion.div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 animate-pulse">Syncing Connection</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthPortal />;
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-blue-500/30 selection:text-blue-200 transition-colors duration-300">
      <AnimatePresence mode="wait">
        <motion.div
          key="dashboard-view"
          initial={{ opacity: 0, filter: 'blur(20px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 1, ease: "circOut" }}
        >
          {/* Background Cinematic Effects */}
          <div className="bg-grain-fx" />
          <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
            <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '4s' }} />
          </div>

          <Sidebar 
            activeTab={activeTab} 
            onTabChange={setActiveTab} 
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          />
          <Navbar 
            searchQuery={searchQuery} 
            setSearchQuery={setSearchQuery} 
            theme={theme} 
            toggleTheme={toggleTheme} 
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          />

          <main className="lg:pl-64 min-h-screen z-10 relative">
            <div className="mx-auto max-w-7xl px-4 sm:px-10 py-12">
              
              <AnimatePresence mode="wait">
                {activeTab === 'dashboard' && (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
              {/* Header Row */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
                      <div>
                        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-gradient">
                            Focus Today
                        </h2>
                        <p className="mt-2 text-zinc-500 font-medium">
                            {stats.pendingTasks === 0 
                              ? "Daily objectives secured. Ready for next sequence?"
                              : `Synchronization complete. ${stats.pendingTasks} missions pending for today.`}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                            <span className="text-zinc-600">Shortcuts:</span>
                            <span className="text-blue-400">N</span>
                            <span className="text-zinc-600">new</span>
                            <span className="mx-1 text-zinc-800">|</span>
                            <span className="text-blue-400">F</span>
                            <span className="text-zinc-600">search</span>
                          </div>
                          <button 
                            onClick={() => setIsModalOpen(true)}
                            className="px-6 py-2.5 bg-white text-black text-xs font-black rounded-full hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-white/10 uppercase tracking-widest"
                          >
                            + New Task
                          </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-12 gap-8 mb-20">
                      {/* Left Column: Tasks */}
                      <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
                          <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Missions</h3>
                              </div>
                          </div>

                          <div className="flex flex-col gap-3">
                              {dashboardTasks.length === 0 ? (
                                  <EmptyState onAction={() => setIsModalOpen(true)} />
                              ) : (
                                  <LayoutGroup>
                                      <motion.div 
                                        layout
                                        className="flex flex-col gap-3"
                                      >
                                      <AnimatePresence mode="popLayout">
                                          {dashboardTasks.map((task) => (
                                          <TaskCard 
                                              key={task.id} 
                                              task={task} 
                                              onToggle={toggleTask} 
                                              onDelete={deleteTask} 
                                              onToggleTimer={toggleTimer}
                                          />
                                          ))}
                                      </AnimatePresence>
                                      </motion.div>
                                  </LayoutGroup>
                              )}
                          </div>

                          {/* Analytics Module */}
                          <div className="mt-4">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Neural Sync</h3>
                            </div>
                            <div className="glass-panel p-6 rounded-[24px] border-white/5 bg-white/[0.02]">
                                <p className="text-xs text-zinc-500 italic">"Focus follows the path of least resistance. Clear the path."</p>
                            </div>
                          </div>
                      </div>

                      {/* Right Column: Analytics */}
                      <div className="col-span-12 lg:col-span-5 flex flex-col gap-8">
                          {/* Stats Panel */}
                          <div className="bg-gradient-to-br from-white/10 to-transparent border border-white/10 rounded-[32px] p-8 relative overflow-hidden group">
                              <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl group-hover:bg-blue-500/30 transition-all"></div>
                              <h4 className="text-sm font-medium text-zinc-400 mb-6 uppercase tracking-widest">Productivity Score</h4>
                              <div className="flex items-center justify-between">
                                  <div className="space-y-1">
                                  <div className="text-5xl font-bold tracking-tighter text-white">{(stats.focusScore / 10).toFixed(1)}</div>
                                  <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest flex items-center gap-1">
                                      ↑ +2.4 from yesterday
                                  </div>
                                  </div>
                                  <div className="relative w-24 h-24 flex items-center justify-center">
                                      <svg className="w-full h-full transform -rotate-90">
                                      <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-white/5" />
                                      <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * stats.completionRate / 100)} className="text-blue-500" strokeLinecap="round" />
                                      </svg>
                                      <span className="absolute text-[10px] font-black uppercase tracking-widest text-zinc-500">Elite</span>
                                  </div>
                              </div>
                          </div>

                          <AnalyticsChart data={stats.chartData} />
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'tasks' && (
                  <motion.div
                    key="tasks"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                      <div className="flex flex-col gap-6 mb-12">
                        <h2 className="text-4xl font-bold text-gradient">System Records</h2>
                        <div className="flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-xl w-fit">
                          {["all", "active", "completed"].map((f) => (
                              <button
                                key={f}
                                onClick={() => setFilter(f as any)}
                                className={cn(
                                  "px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all",
                                  filter === f ? "bg-white/10 text-white" : "text-zinc-600 hover:text-zinc-400"
                                )}
                              >
                                  {f}
                              </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col gap-4">
                          {filteredTasks.length === 0 ? (
                              <div className="py-20 text-center glass-card rounded-[32px]">
                                  <p className="text-zinc-600 font-bold uppercase tracking-widest text-xs">No records matching query</p>
                              </div>
                          ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {filteredTasks.map((task) => (
                                <TaskCard 
                                    key={task.id} 
                                    task={task} 
                                    onToggle={toggleTask} 
                                    onDelete={deleteTask} 
                                    onToggleTimer={toggleTimer}
                                />
                              ))}
                            </div>
                          )}
                      </div>
                  </motion.div>
                )}

                {activeTab === 'pomodoro' && (
                  <motion.div
                    key="pomodoro"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="max-w-4xl mx-auto"
                  >
                    <div className="mb-10 text-center">
                      <h2 className="text-4xl font-bold text-gradient mb-2">Protocol: Pomodoro</h2>
                      <p className="text-zinc-500">Synchronized time-boxing for deep cognitive work.</p>
                    </div>
                    <PomodoroTimer />
                  </motion.div>
                )}

                {activeTab === 'productivity' && (
                   <motion.div
                    key="productivity"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-12"
                   >
                      <div className="flex flex-col gap-2">
                        <h2 className="text-4xl font-bold text-gradient">Productivity Engine</h2>
                        <p className="text-zinc-500 font-medium">Detailed cognitive performance analysis.</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                          { label: "Completion Rate", value: `${stats.completionRate}%`, sub: "Task efficiency" },
                          { label: "Focus Score", value: (stats.focusScore / 10).toFixed(1), sub: "Cognitive load" },
                          { label: "Pending Missions", value: stats.pendingTasks, sub: "Action required" }
                        ].map((stat, i) => (
                          <div key={i} className="glass-panel p-8 rounded-[32px] border-white/5">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-4">{stat.label}</p>
                            <div className="text-4xl font-black text-white">{stat.value}</div>
                            <p className="mt-2 text-xs text-zinc-600">{stat.sub}</p>
                          </div>
                        ))}
                      </div>

                      <div className="glass-panel p-10 rounded-[40px] border-white/5 min-h-[400px]">
                         <div className="flex items-center justify-between mb-8">
                            <h3 className="text-lg font-bold text-white">Efficiency Trends</h3>
                            <div className="text-xs font-bold text-blue-500 uppercase tracking-widest">Live Sync Alpha</div>
                         </div>
                         <AnalyticsChart data={stats.chartData} />
                      </div>
                   </motion.div>
                )}

                {activeTab === 'projects' && (
                   <motion.div
                    key="projects"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-12"
                   >
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col gap-2">
                          <h2 className="text-4xl font-bold text-gradient">Mission Control</h2>
                          <p className="text-zinc-500 font-medium">Logical grouping of active directives.</p>
                        </div>
                        <button 
                          onClick={() => setIsProjectModalOpen(true)}
                          className="px-6 py-2.5 bg-white text-black text-xs font-black rounded-full hover:scale-105 active:scale-95 transition-all shadow-lg shadow-white/10 uppercase tracking-widest flex items-center gap-2"
                        >
                          <Plus size={16} strokeWidth={3} />
                          Establish Project
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project) => {
                          const projectTasks = tasks.filter(t => t.category.toLowerCase() === project.name.toLowerCase() || t.category.toLowerCase() === project.domain.toLowerCase());
                          const completedCount = projectTasks.filter(t => t.completed).length;
                          const syncRate = projectTasks.length > 0 ? Math.round((completedCount / projectTasks.length) * 100) : 0;
                          
                          return (
                            <div key={project.id} className="glass-panel p-8 rounded-[32px] border-white/5 relative overflow-hidden group">
                               <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                  <LayoutGrid size={80} strokeWidth={1} />
                               </div>
                               <div className="relative z-10">
                                 <div className="flex items-center justify-between mb-4">
                                   <h3 className="text-xl font-bold text-white">{project.name}</h3>
                                   <button 
                                      onClick={() => deleteProject(project.id)}
                                      className="p-2 text-zinc-700 hover:text-red-500 transition-colors"
                                   >
                                      <X size={14} />
                                   </button>
                                 </div>
                                 <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest mb-6">
                                    {project.domain || "General Scope"}
                                 </p>
                                 
                                 <div className="space-y-4">
                                    <div className="flex justify-between items-end mb-1">
                                      <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Synchronization</span>
                                      <span className="text-xs text-white font-bold">{syncRate}%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                       <motion.div 
                                          initial={{ width: 0 }}
                                          animate={{ width: `${syncRate}%` }}
                                          className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                                       />
                                    </div>
                                    
                                  <div className="pt-4 flex flex-col gap-2">
                                       {projectTasks.slice(0, 3).map(t => (
                                         <div key={t.id} className="text-[11px] text-zinc-400 flex items-center gap-2">
                                            <div className={cn("w-1 h-1 rounded-full", t.completed ? "bg-emerald-500" : "bg-blue-500")} />
                                            <span className="truncate">{t.title}</span>
                                         </div>
                                       ))}
                                       {projectTasks.length === 0 && <p className="text-[11px] text-zinc-600 italic">No missions assigned</p>}
                                    </div>

                                    <div className="pt-4 mt-2 border-t border-white/5">
                                       <button 
                                          onClick={() => setExpandedProjectId(expandedProjectId === project.id ? null : project.id)}
                                          className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-2"
                                       >
                                          {expandedProjectId === project.id ? "Hide Milestones" : "View Milestones"}
                                       </button>

                                       <AnimatePresence>
                                          {expandedProjectId === project.id && (
                                            <motion.div
                                              initial={{ height: 0, opacity: 0 }}
                                              animate={{ height: "auto", opacity: 1 }}
                                              exit={{ height: 0, opacity: 0 }}
                                              className="overflow-hidden"
                                            >
                                              <div className="pt-6">
                                                <MilestoneManager projectId={project.id} userId={user!.id} />
                                              </div>
                                            </motion.div>
                                          )}
                                       </AnimatePresence>
                                    </div>
                                 </div>
                               </div>
                            </div>
                          )
                        })}
                        
                        {projects.length === 0 && (
                          <button 
                            onClick={() => setIsProjectModalOpen(true)}
                            className="col-span-full py-20 bg-white/[0.02] border border-dashed border-white/5 rounded-[32px] flex flex-col items-center gap-4 group transition-all hover:bg-white/[0.04] hover:border-white/10"
                          >
                             <div className="h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center text-zinc-600 group-hover:text-white transition-colors">
                                <Plus size={24} />
                             </div>
                             <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Establish your first project directive</p>
                          </button>
                        )}
                      </div>
                   </motion.div>
                )}
              </AnimatePresence>

              {/* Developer Credit Footer */}
              <footer className="mt-24 pt-12 border-t border-border flex flex-col items-center gap-6 opacity-40 hover:opacity-100 transition-opacity duration-700">
                <div className="flex items-center gap-4">
                  <div className="h-px w-12 bg-gradient-to-r from-transparent to-zinc-800" />
                  <div className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">
                    Nexus Core Protocol
                  </div>
                  <div className="h-px w-12 bg-gradient-to-l from-transparent to-zinc-800" />
                </div>
                <p className="text-[11px] text-zinc-500 font-medium tracking-wide">
                  Architected & Developed by <span className="text-zinc-200 font-bold px-1.5 py-0.5 rounded bg-white/5 border border-white/10">Pranav Dandge</span>
                </p>
                <div className="text-[9px] text-zinc-800 font-bold uppercase tracking-widest">
                  © 2026 NEXUS PRO • ALL SYSTEMS NOMINAL
                </div>
              </footer>
              
            </div>
          </main>

          <AddTaskModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            onAdd={addTask} 
          />

          <AddProjectModal
            isOpen={isProjectModalOpen}
            onClose={() => setIsProjectModalOpen(false)}
            onAdd={addProject}
          />

          {/* Focus Timer Widget */}
          <AnimatePresence>
              {activeTask && (
                  <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 w-full max-w-md px-6"
                  >
                      <div className="glass-panel p-6 rounded-[32px] border-blue-500/30 shadow-[0_20px_50px_rgba(59,130,246,0.2)]">
                          <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-3">
                                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-white shadow-lg shadow-blue-500/40">
                                      <Timer size={20} className="animate-pulse" />
                                  </div>
                                  <div>
                                      <h5 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Active Flow</h5>
                                      <p className="text-sm font-bold text-white truncate max-w-[200px]">{activeTask.title}</p>
                                  </div>
                              </div>
                              <button 
                                  onClick={() => toggleTimer(activeTask.id)}
                                  className="h-10 w-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
                              >
                                  <Pause size={18} fill="currentColor" />
                              </button>
                          </div>
                          <div className="flex items-end justify-between">
                              <div className="text-4xl font-black text-white tracking-tighter tabular-nums">
                                  {Math.floor(activeTask.timeSpent / 3600).toString().padStart(2, '0')}:
                                  {Math.floor((activeTask.timeSpent % 3600) / 60).toString().padStart(2, '0')}:
                                  {(activeTask.timeSpent % 60).toString().padStart(2, '0')}
                              </div>
                              <button 
                                  onClick={() => toggleTask(activeTask.id)}
                                  className="px-4 py-2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-blue-500 transition-all"
                              >
                                  Complete
                              </button>
                          </div>
                      </div>
                  </motion.div>
              )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
