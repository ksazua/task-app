"use client"

import { CheckCircle2, Circle, ChevronRight, ChevronDown } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { useAppContext } from "@/lib/store"
import { useFilteredTasks } from "@/hooks/use-filtered-tasks"
import { USERS, TAGS } from "@/lib/mock-data"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import type { Task } from "@/lib/types"

function StatusIcon({ status }: { status: Task["status"] }) {
  if (status === "COMPLETED" || status === "FINISHED") {
    return <CheckCircle2 className="h-4 w-4 text-emerald-500" />
  }
  return <Circle className="h-4 w-4 text-muted-foreground" />
}

function PriorityDot({ priority }: { priority: Task["priority"] }) {
  const colors: Record<Task["priority"], string> = {
    LOW: "bg-muted-foreground",
    MEDIUM: "bg-amber-500",
    HIGH: "bg-destructive",
    URGENT: "bg-destructive",
  }
  return (
    <span
      className={cn("h-2 w-2 rounded-full", colors[priority])}
      aria-label={`Priority: ${priority}`}
    />
  )
}

export function TodoView() {
  const tasks = useFilteredTasks()

  if (tasks.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        No tasks found.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-1">
      {tasks.map((task) => (
        <TodoItem key={task.id} task={task} level={0} />
      ))}
    </div>
  )
}

function TodoItem({ task, level }: { task: Task; level: number }) {
  const { tasks, setSelectedTask, updateTask } = useAppContext()
  const [expanded, setExpanded] = useState(false)
  const subtasks = tasks.filter((t) => t.parentId === task.id)
  const hasSubtasks = subtasks.length > 0

  const assignee = USERS.find((u) => u.id === task.assignedToId)
  const taskTags = task.tags
    .map((tagId) => TAGS.find((t) => t.id === tagId))
    .filter(Boolean)

  function toggleComplete() {
    const newStatus = task.status === "COMPLETED" || task.status === "FINISHED"
      ? "TODO"
      : "COMPLETED"
    updateTask(task.id, { status: newStatus, progress: newStatus === "COMPLETED" ? 100 : 0 })
  }

  return (
    <div style={{ paddingLeft: level * 24 }}>
      <div
        className={cn(
          "group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted/60",
          (task.status === "COMPLETED" || task.status === "FINISHED") && "opacity-60"
        )}
      >
        {/* Expand toggle */}
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className={cn(
            "flex h-5 w-5 items-center justify-center rounded text-muted-foreground",
            hasSubtasks ? "hover:bg-accent" : "invisible"
          )}
          aria-label={expanded ? "Collapse subtasks" : "Expand subtasks"}
        >
          {expanded ? (
            <ChevronDown className="h-3.5 w-3.5" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
        </button>

        {/* Checkbox */}
        <button
          type="button"
          onClick={toggleComplete}
          className="flex-shrink-0"
          aria-label={`Mark ${task.title} as ${task.status === "COMPLETED" ? "incomplete" : "complete"}`}
        >
          <StatusIcon status={task.status} />
        </button>

        {/* Priority */}
        <PriorityDot priority={task.priority} />

        {/* Title */}
        <button
          type="button"
          onClick={() => setSelectedTask(task.id)}
          className={cn(
            "flex-1 truncate text-left text-sm font-medium text-foreground",
            (task.status === "COMPLETED" || task.status === "FINISHED") && "line-through"
          )}
        >
          {task.title}
        </button>

        {/* Tags */}
        <div className="hidden items-center gap-1.5 sm:flex">
          {taskTags.slice(0, 2).map((tag) =>
            tag ? (
              <Badge
                key={tag.id}
                variant="outline"
                className="text-[10px] font-medium"
                style={{ borderColor: tag.color, color: tag.color }}
              >
                {tag.name}
              </Badge>
            ) : null
          )}
        </div>

        {/* Assignee */}
        {assignee && (
          <Avatar className="h-6 w-6">
            <AvatarFallback className="bg-accent text-[9px] font-medium text-foreground">
              {assignee.avatar}
            </AvatarFallback>
          </Avatar>
        )}

        {/* Date */}
        {task.deadline && (
          <span className="hidden text-xs text-muted-foreground lg:block">
            {new Date(task.deadline).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>
        )}
      </div>

      {/* Subtasks */}
      {expanded &&
        subtasks.map((subtask) => (
          <TodoItem key={subtask.id} task={subtask} level={level + 1} />
        ))}
    </div>
  )
}
