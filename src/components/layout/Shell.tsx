import { motion } from "motion/react";
import { 
  LayoutDashboard, 
  CheckCircle2, 
  Trash2, 
  Plus, 
  Search, 
  Bell, 
  Settings, 
  User, 
  ChevronRight,
  TrendingUp,
  Clock,
  Zap,
  Target,
  LogOut,
  Sun,
  Moon
} from "lucide-react";
import { cn } from "../../lib/utils";
import { useAuth } from "../../lib/AuthContext";

interface SidebarItemProps {
  icon: any;
  label: string;
  active?: boolean;
  onClick?: () => void;
  id: string;
}

function SidebarItem({ icon: Icon, label, active, onClick, id }: SidebarItemProps) {
  return (
    <button
      onClick={() => onClick?.()}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all duration-200",
        active 
          ? "bg-primary/10 text-primary shadow-sm" 
          : "text-muted-foreground hover:bg-accent hover:text-foreground"
      )}
    >
      <Icon size={18} className={cn(active ? "text-blue-400" : "text-current")} />
      <span className="font-medium">{label}</span>
      {active && (
        <motion.div 
          layoutId="sidebar-active"
          className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"
        />
      )}
    </button>
  );
}

export function Sidebar({ activeTab, onTabChange }: { activeTab: string, onTabChange: (tab: string) => void }) {
  const { logout } = useAuth();
  return (
    <aside className="fixed left-0 top-0 hidden h-full w-64 flex-col border-r border-border bg-background/50 backdrop-blur-2xl p-4 lg:flex z-40 transition-colors duration-300">
      <div className="flex items-center gap-3 px-4 py-8">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <span className="text-white font-bold text-lg leading-none">N</span>
        </div>
        <h1 className="text-xl font-semibold tracking-tight text-foreground italic">Nexus Pro</h1>
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-2 px-2">
        <SidebarItem 
          id="dashboard" 
          icon={LayoutDashboard} 
          label="Dashboard" 
          active={activeTab === 'dashboard'} 
          onClick={() => onTabChange('dashboard')} 
        />
        <SidebarItem 
          id="tasks" 
          icon={CheckCircle2} 
          label="All Tasks" 
          active={activeTab === 'tasks'} 
          onClick={() => onTabChange('tasks')} 
        />
        <SidebarItem 
          id="pomodoro" 
          icon={Clock} 
          label="Pomodoro" 
          active={activeTab === 'pomodoro'} 
          onClick={() => onTabChange('pomodoro')} 
        />
        
        <div className="px-4 mt-8 mb-2">
           <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Analytics</p>
        </div>
        <SidebarItem 
          id="productivity" 
          icon={TrendingUp} 
          label="Productivity" 
          active={activeTab === 'productivity'} 
          onClick={() => onTabChange('productivity')} 
        />
        <SidebarItem 
          id="projects" 
          icon={Target} 
          label="Projects" 
          active={activeTab === 'projects'} 
          onClick={() => onTabChange('projects')} 
        />
      </nav>

      <div className="mt-auto px-2 pt-4 border-t border-white/5">
         <button
           onClick={logout}
           className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-zinc-500 hover:bg-white/5 hover:text-rose-400 transition-all duration-200"
         >
           <LogOut size={18} />
           <span className="font-medium">Logout System</span>
         </button>
      </div>
    </aside>
  );
}

export function Navbar({ 
  searchQuery, 
  setSearchQuery, 
  theme, 
  toggleTheme 
}: { 
  searchQuery: string, 
  setSearchQuery: (q: string) => void,
  theme: 'light' | 'dark',
  toggleTheme: () => void
}) {
  const { user } = useAuth();
  const initials = user?.fullName?.split(' ').map(n => n[0]).join('').toUpperCase() || '??';

  return (
    <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-border bg-background/80 px-10 backdrop-blur-md lg:pl-72 transition-colors duration-300">
      <div className="flex items-center gap-4">
        <div className="relative group w-48 sm:w-96">
           <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-blue-400 transition-colors" />
           <input 
             type="text" 
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
             placeholder="Search projects, tasks, notes..." 
             className="w-full rounded-full bg-white/5 border border-white/10 py-2.5 pl-12 pr-4 text-sm text-zinc-200 outline-none focus:bg-white/10 transition-all placeholder:text-zinc-500 italic"
           />
           <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1 px-2 py-0.5 rounded border border-white/10 bg-white/5 text-[10px] text-zinc-500 font-bold uppercase">
             <span>F</span>
           </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-all group"
          title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {theme === 'dark' ? (
            <Sun size={18} className="transition-transform group-hover:rotate-45" />
          ) : (
            <Moon size={18} className="transition-transform group-hover:-rotate-12" />
          )}
        </button>

        <div className="flex -space-x-2 mr-2">
           <div className="w-8 h-8 rounded-full border-2 border-background bg-zinc-800" />
           <div className="w-8 h-8 rounded-full border-2 border-background bg-blue-900" />
           <div className="w-8 h-8 rounded-full border-2 border-background bg-zinc-700 flex items-center justify-center text-[10px] text-white">+3</div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-foreground leading-none mb-0.5">{user?.fullName}</p>
            <p className="text-[10px] text-muted-foreground font-medium tracking-tighter uppercase">Authorized Identity</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-[1px]">
            <div className="w-full h-full rounded-full bg-background flex items-center justify-center ring-1 ring-white/10 overflow-hidden">
              {user?.avatar ? (
                <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-xs font-bold text-white uppercase">{initials}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
