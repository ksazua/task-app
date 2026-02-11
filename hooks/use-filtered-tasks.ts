"use client"

import { useMemo } from "react"
import { useAppContext } from "@/lib/store"
import type { Task } from "@/lib/types"

/**
 * Hook to filter tasks based on current project, search query, and active filters.
 * Single Responsibility: Only handles task filtering logic.
 */
export function useFilteredTasks(): Task[] {
  const {
    tasks,
    selectedProjectId,
    searchQuery,
    filterPriority,
    filterStatus,
    filterAssignee,
  } = useAppContext()

  return useMemo(() => {
    let filtered = tasks

    // Filter by project
    if (selectedProjectId) {
      filtered = filtered.filter((t) => t.projectId === selectedProjectId)
    }

    // Filter out subtasks from top-level views
    filtered = filtered.filter((t) => t.parentId === null)

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      )
    }

    // Priority filter
    if (filterPriority) {
      filtered = filtered.filter((t) => t.priority === filterPriority)
    }

    // Status filter
    if (filterStatus) {
      filtered = filtered.filter((t) => t.status === filterStatus)
    }

    // Assignee filter
    if (filterAssignee) {
      filtered = filtered.filter((t) => t.assignees.includes(filterAssignee))
    }

    return filtered
  }, [
    tasks,
    selectedProjectId,
    searchQuery,
    filterPriority,
    filterStatus,
    filterAssignee,
  ])
}
