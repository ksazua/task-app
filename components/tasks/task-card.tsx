"use client"

import { Calendar, Link2, MessageSquare, ListChecks } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAppContext } from "@/lib/store"
import { USERS, TASKS } from "@/lib/mock-data"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import type { Task } from "@/lib/types"

interface TaskCardProps {
  task: Task
}

function getProgressColor(progress: number): string {
  if (progress === 0) return "text-muted-foreground"
  if (progress < 50) return "text-amber-500"
  if (progress < 100) return "text-amber-500"
  return "text-emerald-500"
}

function formatDate(dateString: string | null): string {
  if (!dateString) return ""
  const date = new Date(dateString)
  const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"]
  return `${date.getUTCDate()} ${months[date.getUTCMonth()]}`
}

export function TaskCard({ task }: TaskCardProps) {
  const { setSelectedTask } = useAppContext()

  const assigneeUsers = task.assignees
    .map((id) => USERS.find((u) => u.id === id))
    .filter(Boolean)
    .slice(0, 3)

  // Count subtasks
  const subtaskCount = TASKS.filter((t) => t.parentTaskId === task.id).length
  const completedSubtasks = TASKS.filter(
    (t) => t.parentTaskId === task.id && t.status === "COMPLETED"
  ).length

  return (
    <button
      type="button"
      onClick={() => setSelectedTask(task.id)}
      className={cn(
        "group w-full cursor-pointer rounded-xl border border-border bg-card p-3 text-left shadow-sm transition-all",
        "hover:border-foreground/20 hover:shadow-md",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      )}
    >
      {/* Title + Description */}
      <h4 className="mb-1 text-sm font-semibold leading-snug text-foreground">
        {task.title}
      </h4>
      <p className="mb-2.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
        {task.description}
      </p>

      {/* Date + Progress */}
      <div className="mb-2.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Calendar className="h-3.5 w-3.5" />
          <span>{formatDate(task.deadline)}</span>
        </div>
        <div className={cn("flex items-center gap-1 text-xs font-medium", getProgressColor(task.progress))}>
          <ProgressRing progress={task.progress} />
          <span>{task.progress}%</span>
        </div>
      </div>

      {/* Avatars + Meta */}
      <div className="flex items-center justify-between">
        <div className="flex -space-x-1.5">
          {assigneeUsers.map((user) =>
            user ? (
              <Avatar
                key={user.id}
                className="h-7 w-7 border-2 border-card"
              >
                <AvatarFallback className="bg-accent text-[10px] font-medium text-foreground">
                  {user.avatar}
                </AvatarFallback>
              </Avatar>
            ) : null
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {subtaskCount > 0 && (
            <span className="flex items-center gap-1" title={`${completedSubtasks}/${subtaskCount} subtareas completadas`}>
              <ListChecks className="h-3.5 w-3.5" />
              <span className="font-medium">{completedSubtasks}/{subtaskCount}</span>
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
      </div>
    </button>
  )
}

function ProgressRing({ progress }: { progress: number }) {
  const radius = 6
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (progress / 100) * circumference

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle
        cx="8"
        cy="8"
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        opacity={0.2}
      />
      <circle
        cx="8"
        cy="8"
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 8 8)"
      />
    </svg>
  )
}
