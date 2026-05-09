export type Priority = "low" | "medium" | "high" | "urgent";

export interface User {
  id: string;
  email: string;
  fullName: string;
  avatar?: string;
  isOnboarded: boolean;
  createdAt: number;
}

export interface Task {
  id: string;
  userId: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  category: string;
  createdAt: number;
  updatedAt: number;
  completedAt?: number;
  timeSpent: number; // in seconds
  isTimerRunning?: boolean;
}

export interface Activity {
  id: string;
  type: "create" | "complete" | "delete" | "edit";
  taskId: string;
  taskTitle: string;
  timestamp: number;
}

export interface UserStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  completionRate: number;
  focusScore: number;
}

export interface Project {
  id: string;
  userId: string;
  name: string;
  domain: string;
  createdAt: number;
  updatedAt: number;
}

export interface Milestone {
  id: string;
  projectId: string;
  userId: string;
  title: string;
  completed: boolean;
  deadline?: number;
  createdAt: number;
  updatedAt: number;
}
