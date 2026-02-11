"use client"

import React from "react"

import { useCallback, useMemo, useState } from "react"
import {
  COMPANIES,
  CURRENT_USER,
  PROJECTS,
  TASKS,
  USERS,
} from "@/lib/mock-data"
import { AppContext, type AppState } from "@/lib/store"
import type { Task, UserRole, ViewType } from "@/lib/types"

interface AppProviderProps {
  children: React.ReactNode
}

export function AppProvider({ children }: AppProviderProps) {
  const [state, setState] = useState<AppState>({
    tasks: TASKS,
    projects: PROJECTS,
    companies: COMPANIES,
    users: USERS,
    currentUser: CURRENT_USER,
    selectedProjectId: "p3",
    selectedCompanyId: "c1",
    activeView: "board",
    searchQuery: "",
    filterPriority: null,
    filterStatus: null,
    filterAssignee: null,
    sidebarOpen: true,
    selectedTaskId: null,
  })

  const setSelectedProject = useCallback((projectId: string | null) => {
    setState((prev) => ({ ...prev, selectedProjectId: projectId }))
  }, [])

  const setSelectedCompany = useCallback((companyId: string | null) => {
    setState((prev) => ({ ...prev, selectedCompanyId: companyId }))
  }, [])

  const setActiveView = useCallback((view: ViewType) => {
    setState((prev) => ({ ...prev, activeView: view }))
  }, [])

  const setSearchQuery = useCallback((query: string) => {
    setState((prev) => ({ ...prev, searchQuery: query }))
  }, [])

  const setFilterPriority = useCallback((priority: string | null) => {
    setState((prev) => ({ ...prev, filterPriority: priority }))
  }, [])

  const setFilterStatus = useCallback((status: string | null) => {
    setState((prev) => ({ ...prev, filterStatus: status }))
  }, [])

  const setFilterAssignee = useCallback((assignee: string | null) => {
    setState((prev) => ({ ...prev, filterAssignee: assignee }))
  }, [])

  const setSidebarOpen = useCallback((open: boolean) => {
    setState((prev) => ({ ...prev, sidebarOpen: open }))
  }, [])

  const setSelectedTask = useCallback((taskId: string | null) => {
    setState((prev) => ({ ...prev, selectedTaskId: taskId }))
  }, [])

  const updateTask = useCallback((taskId: string, updates: Partial<Task>) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId ? { ...t, ...updates } : t
      ),
    }))
  }, [])

  const addTask = useCallback((task: Task) => {
    setState((prev) => ({
      ...prev,
      tasks: [...prev.tasks, task],
    }))
  }, [])

  const deleteTask = useCallback((taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
    }))
  }, [])

  const moveTask = useCallback(
    (taskId: string, newStatus: Task["status"]) => {
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) =>
          t.id === taskId
            ? {
                ...t,
                status: newStatus,
                progress:
                  newStatus === "COMPLETED" || newStatus === "FINISHED"
                    ? 100
                    : t.progress,
              }
            : t
        ),
      }))
    },
    []
  )

  const switchRole = useCallback((role: UserRole) => {
    const user = USERS.find((u) => u.role === role) || USERS[0]
    setState((prev) => ({ ...prev, currentUser: user }))
  }, [])

  const addProject = useCallback((project: any, companyId: string) => {
    setState((prev) => ({
      ...prev,
      projects: [...prev.projects, project],
      companies: prev.companies.map((c) =>
        c.id === companyId
          ? { ...c, projects: [...c.projects, project.id] }
          : c
      ),
    }))
  }, [])

  const contextValue = useMemo(
    () => ({
      ...state,
      setSelectedProject,
      setSelectedCompany,
      setActiveView,
      setSearchQuery,
      setFilterPriority,
      setFilterStatus,
      setFilterAssignee,
      setSidebarOpen,
      setSelectedTask,
      updateTask,
      addTask,
      deleteTask,
      moveTask,
      switchRole,
      addProject,
    }),
    [
      state,
      setSelectedProject,
      setSelectedCompany,
      setActiveView,
      setSearchQuery,
      setFilterPriority,
      setFilterStatus,
      setFilterAssignee,
      setSidebarOpen,
      setSelectedTask,
      updateTask,
      addTask,
      deleteTask,
      moveTask,
      switchRole,
      addProject,
    ]
  )

  return (
    <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
  )
}
