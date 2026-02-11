"use client"

import {
  Calendar,
  CheckCircle2,
  Clock,
  Link2,
  MessageSquare,
  Tag,
  User,
  X,
  AlertTriangle,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useAppContext } from "@/lib/store"
import { USERS, TAGS } from "@/lib/mock-data"
import { hasPermission } from "@/lib/permissions"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CreateTaskDialog } from "@/components/dialogs/create-task-dialog"
import { t, STATUS_MAP, PRIORITY_MAP } from "@/lib/translations"
import type { Task } from "@/lib/types"

const STATUS_OPTIONS = Object.entries(STATUS_MAP).map(([value, label]) => ({
  value,
  label,
}))

const PRIORITY_OPTIONS = Object.entries(PRIORITY_MAP).map(([value, label]) => ({
  value,
  label,
}))

export function TaskDetailPanel() {
  const { selectedTaskId, setSelectedTask, tasks, currentUser, updateTask } =
    useAppContext()

  const task = tasks.find((t) => t.id === selectedTaskId)
  if (!task) return null

  const assignee = USERS.find((u) => u.id === task.assignedToId)
  const taskTags = task.tags
    .map((tagId) => TAGS.find((t) => t.id === tagId))
    .filter(Boolean)
  const subtasks = tasks.filter((t) => t.parentId === task.id)
  const canEdit = hasPermission(currentUser.role, "canEditTask")
  const canApprove = hasPermission(currentUser.role, "canApproveTask")

  const isOverdue =
    task.deadline &&
    new Date(task.deadline) < new Date() &&
    task.status !== "FINISHED"

  return (
    <aside className="fixed right-0 top-0 z-50 flex h-screen w-full max-w-md flex-col border-l border-border bg-card shadow-xl sm:max-w-lg">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <h2 className="text-lg font-bold text-foreground">Detalles de la tarea</h2>
        <button
          type="button"
          onClick={() => setSelectedTask(null)}
          className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
          aria-label="Cerrar panel"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <ScrollArea className="flex-1">
        <div className="flex flex-col gap-6 p-6">
          {/* Title */}
          <div>
            <h3 className="text-xl font-bold leading-tight text-foreground">
              {task.title}
            </h3>
            {isOverdue && (
              <div className="mt-2 flex items-center gap-1.5 text-sm text-destructive">
                <AlertTriangle className="h-4 w-4" />
                <span className="font-medium">Overdue</span>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Description
            </label>
            <p className="text-sm leading-relaxed text-foreground">
              {task.description}
            </p>
          </div>

          <Separator />

          {/* Status & Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Status
              </label>
              {canEdit ? (
                <Select
                  value={task.status}
                  onValueChange={(value) =>
                    updateTask(task.id, {
                      status: value as Task["status"],
                      progress:
                        value === "COMPLETED" || value === "FINISHED"
                          ? 100
                          : task.progress,
                    })
                  }
                >
                  <SelectTrigger className="h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((opt) => (
                      <SelectItem
                        key={opt.value}
                        value={opt.value}
                        disabled={opt.value === "FINISHED" && !canApprove}
                      >
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <span className="text-sm text-foreground">
                  {STATUS_OPTIONS.find((o) => o.value === task.status)?.label}
                </span>
              )}
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Priority
              </label>
              {canEdit ? (
                <Select
                  value={task.priority}
                  onValueChange={(value) =>
                    updateTask(task.id, {
                      priority: value as Task["priority"],
                    })
                  }
                >
                  <SelectTrigger className="h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PRIORITY_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <span className="text-sm text-foreground">
                  {PRIORITY_OPTIONS.find((o) => o.value === task.priority)?.label}
                </span>
              )}
            </div>
          </div>

          {/* Assignee */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <User className="h-3.5 w-3.5" />
              Assignee
            </label>
            {assignee ? (
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-accent text-xs font-medium text-foreground">
                    {assignee.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {assignee.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {assignee.email}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Unassigned</p>
            )}
          </div>

          {/* Time Tracking */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              Time Tracking
            </label>
            <div className="grid grid-cols-3 gap-3">
              <TimeBlock
                label="Estimated"
                value={task.estimatedHours ? `${task.estimatedHours}h` : "-"}
              />
              <TimeBlock
                label="Actual"
                value={task.actualHours ? `${task.actualHours}h` : "-"}
              />
              <TimeBlock
                label="Deadline"
                value={
                  task.deadline
                    ? new Date(task.deadline).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })
                    : "-"
                }
              />
            </div>
          </div>

          {/* Progress */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Progress
            </label>
            <div className="flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className={cn(
                    "h-full rounded-full transition-all",
                    task.progress === 100
                      ? "bg-emerald-500"
                      : task.progress > 50
                        ? "bg-amber-500"
                        : "bg-muted-foreground"
                  )}
                  style={{ width: `${task.progress}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-foreground">
                {task.progress}%
              </span>
            </div>
          </div>

          {/* Tags */}
          {taskTags.length > 0 && (
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Tag className="h-3.5 w-3.5" />
                Tags
              </label>
              <div className="flex flex-wrap gap-1.5">
                {taskTags.map((tag) =>
                  tag ? (
                    <Badge
                      key={tag.id}
                      variant="outline"
                      className="text-xs font-medium"
                      style={{ borderColor: tag.color, color: tag.color }}
                    >
                      {tag.name}
                    </Badge>
                  ) : null
                )}
              </div>
            </div>
          )}

          {/* Delay Reason */}
          {task.delayReason && (
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-destructive">
                <AlertTriangle className="h-3.5 w-3.5" />
                Delay Reason
              </label>
              <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-3">
                <p className="text-sm text-foreground">{task.delayReason}</p>
              </div>
            </div>
          )}

          {/* Require delay reason when overdue and completing */}
          {isOverdue &&
            canEdit &&
            !task.delayReason &&
            task.status !== "COMPLETED" &&
            task.status !== "FINISHED" && (
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-destructive">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Delay Reason Required
                </label>
                <Textarea
                  placeholder="This task is overdue. Please explain the reason for delay before marking it as complete..."
                  className="min-h-[80px] resize-none text-sm"
                  onChange={(e) => updateTask(task.id, { delayReason: e.target.value })}
                />
              </div>
            )}

          {/* Subtasks */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t.subtasks} ({subtasks.length})
              </label>
              {canEdit && (
                <CreateTaskDialog
                  projectId={task.projectId}
                  parentTaskId={task.id}
                  trigger={
                    <Button variant="ghost" size="sm" className="h-7 gap-1.5 text-xs">
                      <ChevronRight className="h-3 w-3" />
                      {t.createSubtask}
                    </Button>
                  }
                />
              )}
            </div>
            {subtasks.length > 0 && (
              <div className="flex flex-col gap-1.5">
                {subtasks.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSelectedTask(sub.id)}
                    className="flex items-center gap-2 rounded-lg border border-border p-3 text-left transition-colors hover:bg-muted/50"
                  >
                    <CheckCircle2
                      className={cn(
                        "h-4 w-4 flex-shrink-0",
                        sub.status === "COMPLETED" || sub.status === "FINISHED"
                          ? "text-emerald-500"
                          : "text-muted-foreground"
                      )}
                    />
                    <span className="flex-1 truncate text-sm font-medium text-foreground">
                      {sub.title}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {sub.progress}%
                    </span>
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Meta row */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Link2 className="h-3.5 w-3.5" />
              {task.attachments} attachments
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="h-3.5 w-3.5" />
              {task.comments} comments
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              Created{" "}
              {new Date(task.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
      </ScrollArea>

      {/* Footer Actions */}
      {canEdit && (
        <div className="flex items-center justify-end gap-2 border-t border-border px-6 py-3">
          {canApprove && task.status === "COMPLETED" && (
            <Button
              size="sm"
              onClick={() =>
                updateTask(task.id, { status: "FINISHED", progress: 100 })
              }
            >
              Approve & Finish
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={() => setSelectedTask(null)}>
            Close
          </Button>
        </div>
      )}
    </aside>
  )
}

function TimeBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/60 p-2.5 text-center">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-bold text-foreground">{value}</p>
    </div>
  )
}
