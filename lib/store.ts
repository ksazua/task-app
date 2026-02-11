// ============================================================
// Store - Centralized state management with React context
// Dependency Inversion: Components depend on abstractions
// ============================================================

"use client"

import { createContext, useContext } from "react"
import type { Company, Project, Task, User, UserRole, ViewType } from "./types"

export interface AppState {
  // Data
  tasks: Task[]
  projects: Project[]
  companies: Company[]
  users: User[]
  currentUser: User
  // UI State
  selectedProjectId: string | null
  selectedCompanyId: string | null
  activeView: ViewType
  searchQuery: string
  filterPriority: string | null
  filterStatus: string | null
  filterAssignee: string | null
  sidebarOpen: boolean
  selectedTaskId: string | null
}

export interface AppActions {
  setSelectedProject: (projectId: string | null) => void
  setSelectedCompany: (companyId: string | null) => void
  setActiveView: (view: ViewType) => void
  setSearchQuery: (query: string) => void
  setFilterPriority: (priority: string | null) => void
  setFilterStatus: (status: string | null) => void
  setFilterAssignee: (assignee: string | null) => void
  setSidebarOpen: (open: boolean) => void
  setSelectedTask: (taskId: string | null) => void
  updateTask: (taskId: string, updates: Partial<Task>) => void
  addTask: (task: Task) => void
  deleteTask: (taskId: string) => void
  moveTask: (taskId: string, newStatus: Task["status"]) => void
  switchRole: (role: UserRole) => void
  addProject: (project: Project, companyId: string) => void
}

export type AppContextType = AppState & AppActions

export const AppContext = createContext<AppContextType | null>(null)

export function useAppContext(): AppContextType {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider")
  }
  return context
}
