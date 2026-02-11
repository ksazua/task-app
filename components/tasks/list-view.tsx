"use client"

import React from "react"

import {
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Link2,
  Loader2,
  MessageSquare,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useAppContext } from "@/lib/store"
import { useFilteredTasks } from "@/hooks/use-filtered-tasks"
import { USERS, TAGS } from "@/lib/mock-data"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import type { Task, TaskStatus } from "@/lib/types"

const STATUS_CONFIG: Record<
  TaskStatus,
  { label: string; icon: React.ElementType; color: string }
> = {
  TODO: { label: "Planned", icon: Circle, color: "text-muted-foreground" },
  IN_PROGRESS: {
    label: "In Progress",
    icon: Loader2,
    color: "text-amber-500",
  },
  COMPLETED: {
    label: "Done",
    icon: CheckCircle2,
    color: "text-emerald-500",
  },
  FINISHED: { label: "Closed", icon: Clock, color: "text-muted-foreground" },
}

export function ListView() {
  const tasks = useFilteredTasks()

  const grouped = (
    ["TODO", "IN_PROGRESS", "COMPLETED", "FINISHED"] as TaskStatus[]
  ).map((status) => ({
    status,
    config: STATUS_CONFIG[status],
    tasks: tasks.filter((t) => t.status === status),
  }))

  return (
    <div className="flex flex-col gap-6">
      {grouped.map(
        ({ status, config, tasks: groupTasks }) =>
          groupTasks.length > 0 && (
            <section key={status}>
              <div className="mb-3 flex items-center gap-2">
                <config.icon className={cn("h-4 w-4", config.color)} />
                <h3 className="text-sm font-semibold text-foreground">
                  {config.label}
                </h3>
                <span className="text-xs text-muted-foreground">
                  ({groupTasks.length})
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {groupTasks.map((task) => (
                  <ListItem key={task.id} task={task} />
                ))}
              </div>
            </section>
          )
      )}
    </div>
  )
}

function ListItem({ task }: { task: Task }) {
  const { setSelectedTask } = useAppContext()
  const assignee = USERS.find((u) => u.id === task.assignedToId)
  const taskTags = task.tags
    .map((tagId) => TAGS.find((t) => t.id === tagId))
    .filter(Boolean)

  const priorityColors: Record<Task["priority"], string> = {
    LOW: "border-l-muted-foreground",
    MEDIUM: "border-l-amber-500",
    HIGH: "border-l-destructive",
    URGENT: "border-l-destructive",
  }

  return (
    <button
      type="button"
      onClick={() => setSelectedTask(task.id)}
      className={cn(
        "flex w-full items-center gap-4 rounded-lg border border-border bg-card p-4 text-left transition-all",
        "border-l-[3px] hover:shadow-md",
        priorityColors[task.priority]
      )}
    >
      {/* Main Info */}
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-sm font-semibold text-foreground">
          {task.title}
        </h4>
        <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
          {task.description}
        </p>
      </div>

      {/* Tags */}
      <div className="hidden items-center gap-1 md:flex">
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

      {/* Meta */}
      <div className="hidden items-center gap-4 text-xs text-muted-foreground lg:flex">
        {task.deadline && (
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(task.deadline).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>
        )}
        <span className="flex items-center gap-1">
          <Link2 className="h-3.5 w-3.5" />
          {task.attachments}
        </span>
        <span className="flex items-center gap-1">
          <MessageSquare className="h-3.5 w-3.5" />
          {task.comments}
        </span>
      </div>

      {/* Progress */}
      <div className="hidden items-center gap-2 sm:flex">
        <div className="h-1.5 w-12 overflow-hidden rounded-full bg-muted">
          <div
            className={cn(
              "h-full rounded-full",
              task.progress === 100
                ? "bg-emerald-500"
                : task.progress > 0
                  ? "bg-amber-500"
                  : "bg-muted-foreground/30"
            )}
            style={{ width: `${task.progress}%` }}
          />
        </div>
        <span className="w-7 text-right text-xs font-medium text-muted-foreground">
          {task.progress}%
        </span>
      </div>

      {/* Assignee */}
      {assignee && (
        <Avatar className="h-7 w-7 flex-shrink-0">
          <AvatarFallback className="bg-accent text-[10px] font-medium text-foreground">
            {assignee.avatar}
          </AvatarFallback>
        </Avatar>
      )}
    </button>
  )
}
