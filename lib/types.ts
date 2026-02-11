// ============================================================
// Domain Types - Single Responsibility: Type definitions only
// ============================================================

export type UserRole = "ADMIN" | "PM" | "MEMBER" | "CLIENT"

export type TaskStatus = "TODO" | "IN_PROGRESS" | "COMPLETED" | "FINISHED"

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar: string
  departments: string[]
}

export interface Department {
  id: string
  name: string
}

export interface Tag {
  id: string
  name: string
  color: string
}

export interface Task {
  id: string
  title: string
  description: string
  priority: TaskPriority
  status: TaskStatus
  estimatedHours: number | null
  actualHours: number | null
  deadline: string | null
  delayReason: string | null
  parentId: string | null
  projectId: string
  assignedToId: string | null
  assignees: string[]
  tags: string[]
  subtasks: string[]
  attachments: number
  comments: number
  progress: number
  createdAt: string
}

export interface Project {
  id: string
  name: string
  description: string
  startDate: string
  color: string
  tasks: string[]
  guests: string[]
}

export interface Company {
  id: string
  name: string
  projects: string[]
}

// View types for the main content area
export type ViewType = "board" | "todo" | "table" | "list"

// Kanban column definition
export interface KanbanColumn {
  id: TaskStatus
  title: string
  icon: string
}

// Role-based permissions
export interface RolePermissions {
  canCreateTask: boolean
  canEditTask: boolean
  canDeleteTask: boolean
  canAssignTask: boolean
  canApproveTask: boolean
  canInviteGuest: boolean
  canViewReports: boolean
  canManageUsers: boolean
}
