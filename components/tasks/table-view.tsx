"use client"

import { ArrowUpDown } from "lucide-react"
import { useMemo, useState } from "react"
import { cn } from "@/lib/utils"
import { useAppContext } from "@/lib/store"
import { useFilteredTasks } from "@/hooks/use-filtered-tasks"
import { USERS, TAGS } from "@/lib/mock-data"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Task } from "@/lib/types"

type SortField = "title" | "status" | "priority" | "deadline" | "progress"
type SortDir = "asc" | "desc"

const STATUS_LABELS: Record<Task["status"], string> = {
  TODO: "To do",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed",
  FINISHED: "Finished",
}

const STATUS_COLORS: Record<Task["status"], string> = {
  TODO: "bg-muted text-muted-foreground",
  IN_PROGRESS: "bg-amber-100 text-amber-700",
  COMPLETED: "bg-emerald-100 text-emerald-700",
  FINISHED: "bg-muted text-muted-foreground",
}

const PRIORITY_LABELS: Record<Task["priority"], string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
  URGENT: "Urgent",
}

const PRIORITY_COLORS: Record<Task["priority"], string> = {
  LOW: "bg-muted text-muted-foreground",
  MEDIUM: "bg-amber-100 text-amber-700",
  HIGH: "bg-destructive/10 text-destructive",
  URGENT: "bg-destructive/10 text-destructive",
}

export function TableView() {
  const tasks = useFilteredTasks()
  const { setSelectedTask } = useAppContext()
  const [sortField, setSortField] = useState<SortField>("deadline")
  const [sortDir, setSortDir] = useState<SortDir>("asc")

  const sorted = useMemo(() => {
    return [...tasks].sort((a, b) => {
      let cmp = 0
      switch (sortField) {
        case "title":
          cmp = a.title.localeCompare(b.title)
          break
        case "status":
          cmp = a.status.localeCompare(b.status)
          break
        case "priority": {
          const order = { URGENT: 0, HIGH: 1, MEDIUM: 2, LOW: 3 }
          cmp = order[a.priority] - order[b.priority]
          break
        }
        case "deadline":
          cmp = (a.deadline || "").localeCompare(b.deadline || "")
          break
        case "progress":
          cmp = a.progress - b.progress
          break
      }
      return sortDir === "asc" ? cmp : -cmp
    })
  }, [tasks, sortField, sortDir])

  function toggleSort(field: SortField) {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortField(field)
      setSortDir("asc")
    }
  }

  if (tasks.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        No tasks found.
      </div>
    )
  }

  return (
    <div className="overflow-auto rounded-xl border border-border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <SortableHead
              label="Task"
              field="title"
              currentField={sortField}
              currentDir={sortDir}
              onToggle={toggleSort}
            />
            <SortableHead
              label="Status"
              field="status"
              currentField={sortField}
              currentDir={sortDir}
              onToggle={toggleSort}
            />
            <SortableHead
              label="Priority"
              field="priority"
              currentField={sortField}
              currentDir={sortDir}
              onToggle={toggleSort}
            />
            <TableHead className="hidden lg:table-cell">Assignee</TableHead>
            <TableHead className="hidden md:table-cell">Tags</TableHead>
            <SortableHead
              label="Deadline"
              field="deadline"
              currentField={sortField}
              currentDir={sortDir}
              onToggle={toggleSort}
            />
            <SortableHead
              label="Progress"
              field="progress"
              currentField={sortField}
              currentDir={sortDir}
              onToggle={toggleSort}
              className="text-right"
            />
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map((task) => {
            const assignee = USERS.find((u) => u.id === task.assignedToId)
            const taskTags = task.tags
              .map((tagId) => TAGS.find((t) => t.id === tagId))
              .filter(Boolean)

            return (
              <TableRow
                key={task.id}
                className="cursor-pointer transition-colors hover:bg-muted/40"
                onClick={() => setSelectedTask(task.id)}
              >
                <TableCell className="max-w-[280px] truncate font-medium text-foreground">
                  {task.title}
                </TableCell>
                <TableCell>
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
                      STATUS_COLORS[task.status]
                    )}
                  >
                    {STATUS_LABELS[task.status]}
                  </span>
                </TableCell>
                <TableCell>
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
                      PRIORITY_COLORS[task.priority]
                    )}
                  >
                    {PRIORITY_LABELS[task.priority]}
                  </span>
                </TableCell>
                <TableCell className="hidden lg:table-cell">
                  {assignee && (
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="bg-accent text-[9px] font-medium text-foreground">
                          {assignee.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-muted-foreground">
                        {assignee.name}
                      </span>
                    </div>
                  )}
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <div className="flex items-center gap-1">
                    {taskTags.slice(0, 2).map((tag) =>
                      tag ? (
                        <Badge
                          key={tag.id}
                          variant="outline"
                          className="text-[10px]"
                          style={{ borderColor: tag.color, color: tag.color }}
                        >
                          {tag.name}
                        </Badge>
                      ) : null
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {task.deadline
                    ? new Date(task.deadline).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })
                    : "-"}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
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
                    <span className="w-8 text-xs font-medium text-muted-foreground">
                      {task.progress}%
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

function SortableHead({
  label,
  field,
  currentField,
  currentDir,
  onToggle,
  className,
}: {
  label: string
  field: SortField
  currentField: SortField
  currentDir: SortDir
  onToggle: (field: SortField) => void
  className?: string
}) {
  return (
    <TableHead className={className}>
      <button
        type="button"
        className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider"
        onClick={() => onToggle(field)}
      >
        {label}
        <ArrowUpDown
          className={cn(
            "h-3 w-3",
            currentField === field
              ? "text-foreground"
              : "text-muted-foreground/50"
          )}
        />
      </button>
    </TableHead>
  )
}
