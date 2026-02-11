"use client"

import React from "react"

import { CheckCircle2, Circle, Clock, Loader2, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAppContext } from "@/lib/store"
import { useFilteredTasks } from "@/hooks/use-filtered-tasks"
import { hasPermission } from "@/lib/permissions"
import { TaskCard } from "./task-card"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { TaskStatus } from "@/lib/types"

interface ColumnDef {
  id: TaskStatus
  title: string
  icon: React.ElementType
  iconColor: string
}

const COLUMNS: ColumnDef[] = [
  {
    id: "TODO",
    title: "Planeado",
    icon: Circle,
    iconColor: "text-muted-foreground",
  },
  {
    id: "IN_PROGRESS",
    title: "En progreso",
    icon: Loader2,
    iconColor: "text-amber-500",
  },
  {
    id: "COMPLETED",
    title: "Completado",
    icon: CheckCircle2,
    iconColor: "text-emerald-500",
  },
  {
    id: "FINISHED",
    title: "Cerrado",
    icon: Clock,
    iconColor: "text-muted-foreground",
  },
]

export function KanbanBoard() {
  const filteredTasks = useFilteredTasks()

  return (
    <div className="flex h-full w-full gap-2 pb-4">
      {COLUMNS.map((column) => {
        const columnTasks = filteredTasks.filter(
          (t) => t.status === column.id
        )
        return (
          <KanbanColumn
            key={column.id}
            column={column}
            tasks={columnTasks}
          />
        )
      })}
    </div>
  )
}

interface KanbanColumnProps {
  column: ColumnDef
  tasks: ReturnType<typeof useFilteredTasks>
}

function KanbanColumn({ column, tasks }: KanbanColumnProps) {
  const { currentUser, moveTask } = useAppContext()
  const canCreate = hasPermission(currentUser.role, "canCreateTask")

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault()
    e.currentTarget.classList.add("ring-2", "ring-ring/40")
  }

  function handleDragLeave(e: React.DragEvent) {
    e.currentTarget.classList.remove("ring-2", "ring-ring/40")
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    e.currentTarget.classList.remove("ring-2", "ring-ring/40")
    const taskId = e.dataTransfer.getData("text/plain")
    if (taskId) {
      moveTask(taskId, column.id)
    }
  }

  return (
    <div
      className="flex min-w-0 flex-1 flex-col rounded-xl bg-muted/50"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between px-2.5 py-2">
        <div className="flex items-center gap-2 min-w-0">
          <column.icon
            className={cn("h-4.5 w-4.5 flex-shrink-0", column.iconColor)}
          />
          <h3 className="text-sm font-semibold text-foreground truncate">
            {column.title}
          </h3>
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-muted px-1.5 text-xs font-medium text-muted-foreground flex-shrink-0">
            {tasks.length}
          </span>
        </div>
        {canCreate && (
          <button
            type="button"
            className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground flex-shrink-0"
            aria-label={`Add task to ${column.title}`}
          >
            <Plus className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Cards */}
      <ScrollArea className="flex-1 px-2 pb-2">
        <div className="flex flex-col gap-2">
          {tasks.map((task) => (
            <DraggableTaskCard key={task.id} task={task} />
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}

function DraggableTaskCard({
  task,
}: { task: ReturnType<typeof useFilteredTasks>[number] }) {
  function handleDragStart(e: React.DragEvent) {
    e.dataTransfer.setData("text/plain", task.id)
    e.dataTransfer.effectAllowed = "move"
  }

  return (
    <div draggable onDragStart={handleDragStart} className="cursor-grab active:cursor-grabbing">
      <TaskCard task={task} />
    </div>
  )
}
