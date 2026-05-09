import { useState, useEffect, useMemo } from "react";
import { Task, Activity, Priority, Project, Milestone } from "../types";

// Helper for local storage
const storage = {
  get: <T>(key: string): T[] => {
    try {
      const data = localStorage.getItem(`nexus_${key}`);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },
  set: <T>(key: string, data: T[]) => {
    localStorage.setItem(`nexus_${key}`, JSON.stringify(data));
  }
};

export function useMilestones(projectId?: string, userId?: string) {
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!projectId || !userId) {
      setMilestones([]);
      setIsLoading(false);
      return;
    }
    const allMilestones = storage.get<Milestone>("milestones");
    const filtered = allMilestones.filter(m => m.projectId === projectId && m.userId === userId);
    setMilestones(filtered);
    setIsLoading(false);
  }, [projectId, userId]);

  const addMilestone = async (title: string, deadline?: number) => {
    if (!projectId || !userId) return;
    const all = storage.get<Milestone>("milestones");
    const newItem: Milestone = {
      id: Math.random().toString(36).substr(2, 9),
      projectId,
      userId,
      title,
      completed: false,
      deadline: deadline || null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const updated = [...all, newItem];
    storage.set("milestones", updated);
    setMilestones(updated.filter(m => m.projectId === projectId && m.userId === userId));
  };

  const toggleMilestone = async (id: string, completed: boolean) => {
    const all = storage.get<Milestone>("milestones");
    const updated = all.map(m => m.id === id ? { ...m, completed: !completed, updatedAt: Date.now() } : m);
    storage.set("milestones", updated);
    setMilestones(updated.filter(m => m.projectId === projectId && m.userId === userId));
  };

  const deleteMilestone = async (id: string) => {
    const all = storage.get<Milestone>("milestones");
    const updated = all.filter(m => m.id !== id);
    storage.set("milestones", updated);
    setMilestones(updated.filter(m => m.projectId === projectId && m.userId === userId));
  };

  return { milestones, addMilestone, toggleMilestone, deleteMilestone, isLoading };
}

export function useProjects(userId?: string) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setProjects([]);
      setIsLoading(false);
      return;
    }
    const all = storage.get<Project>("projects");
    const filtered = all.filter(p => p.userId === userId).sort((a, b) => b.createdAt - a.createdAt);
    setProjects(filtered);
    setIsLoading(false);
  }, [userId]);

  const addProject = async (name: string, domain: string) => {
    if (!userId) return;
    const all = storage.get<Project>("projects");
    const newItem: Project = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      name,
      domain,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const updated = [newItem, ...all];
    storage.set("projects", updated);
    setProjects(updated.filter(p => p.userId === userId));
  };

  const deleteProject = async (id: string) => {
    const all = storage.get<Project>("projects");
    const updated = all.filter(p => p.id !== id);
    storage.set("projects", updated);
    setProjects(updated.filter(p => p.userId === userId));
  };

  return { projects, addProject, deleteProject, isLoading };
}

export function useTasks(userId?: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setTasks([]);
      setIsLoading(false);
      return;
    }
    const all = storage.get<Task>("tasks");
    const filtered = all.filter(t => t.userId === userId).sort((a, b) => b.createdAt - a.createdAt);
    setTasks(filtered);
    setIsLoading(false);
  }, [userId]);

  const addTask = async (title: string, priority: Priority = "medium", category: string = "General", description?: string) => {
    if (!userId) return;
    const all = storage.get<Task>("tasks");
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      title,
      description: description || "",
      completed: false,
      priority,
      category,
      createdAt: Date.now(),
      timeSpent: 0,
      isTimerRunning: false,
      updatedAt: Date.now(),
    };
    const updated = [newTask, ...all];
    storage.set("tasks", updated);
    setTasks(updated.filter(t => t.userId === userId));
  };

  const toggleTask = async (id: string) => {
    const all = storage.get<Task>("tasks");
    const updated = all.map(t => {
      if (t.id === id) {
        const completed = !t.completed;
        return {
          ...t,
          completed,
          completedAt: completed ? Date.now() : undefined,
          updatedAt: Date.now(),
        };
      }
      return t;
    });
    storage.set("tasks", updated);
    setTasks(updated.filter(t => t.userId === userId));
  };

  const deleteTask = async (id: string) => {
    const all = storage.get<Task>("tasks");
    const updated = all.filter(t => t.id !== id);
    storage.set("tasks", updated);
    setTasks(updated.filter(t => t.userId === userId));
  };

  const toggleTimer = async (id: string) => {
    const all = storage.get<Task>("tasks");
    const updated = all.map(t => {
      // Stop other timers
      if (t.id !== id && t.isTimerRunning) {
        return { ...t, isTimerRunning: false, updatedAt: Date.now() };
      }
      // Toggle targets timer
      if (t.id === id) {
        return { ...t, isTimerRunning: !t.isTimerRunning, updatedAt: Date.now() };
      }
      return t;
    });
    storage.set("tasks", updated);
    setTasks(updated.filter(t => t.userId === userId));
  };

  // Local timer increment logic
  useEffect(() => {
    const interval = setInterval(() => {
      setTasks((prev) =>
        prev.map((t) => {
          if (t.isTimerRunning && !t.completed) {
            return { ...t, timeSpent: t.timeSpent + 1 };
          }
          return t;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Sync to local storage every 5 seconds if someone is timing
  useEffect(() => {
    const interval = setInterval(() => {
      if (tasks.some(t => t.isTimerRunning)) {
        storage.set("tasks", tasks);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [tasks]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    const focusScore = Math.min(100, Math.round((completed * 10) + (total > 0 ? 20 : 0)));

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const chartData = Array.from({ length: 7 }).map((_, i) => {
      const dt = new Date();
      dt.setDate(dt.getDate() - (6 - i));
      const dayName = days[dt.getDay()];
      const dayStart = new Date(dt.setHours(0, 0, 0, 0)).getTime();
      const dayEnd = new Date(dt.setHours(23, 59, 59, 999)).getTime();

      const createdCount = tasks.filter(t => t.createdAt >= dayStart && t.createdAt <= dayEnd).length;
      const completedCount = tasks.filter(t => t.completedAt && t.completedAt >= dayStart && t.completedAt <= dayEnd).length;
      
      const efficiency = createdCount > 0 
        ? Math.min(100, Math.round((completedCount / createdCount) * 40 + 60))
        : completedCount > 0 ? 85 : 40;
      
      return {
        name: dayName,
        tasks: createdCount + completedCount,
        efficiency: efficiency,
      };
    });

    return {
      totalTasks: total,
      completedTasks: completed,
      pendingTasks: pending,
      completionRate,
      focusScore,
      chartData
    };
  }, [tasks]);

  return {
    tasks,
    activities,
    stats,
    isLoading,
    addTask,
    toggleTask,
    deleteTask,
    toggleTimer,
  };
}
