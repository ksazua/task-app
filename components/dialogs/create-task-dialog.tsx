"use client"

import React from "react"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useAppContext } from "@/lib/store"
import { t, PRIORITY_MAP } from "@/lib/translations"
import type { Task, TaskPriority } from "@/lib/types"

interface CreateTaskDialogProps {
  projectId?: string
  parentTaskId?: string | null
  trigger?: React.ReactNode
}

export function CreateTaskDialog({ projectId, parentTaskId = null, trigger }: CreateTaskDialogProps) {
  const { addTask, selectedProjectId, currentUser } = useAppContext()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState<TaskPriority>("MEDIUM")
  const [estimatedHours, setEstimatedHours] = useState("")

  const finalProjectId = projectId || selectedProjectId || ""

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newTask: Task = {
      id: `task-${Date.now()}`,
      title,
      description,
      priority,
      status: "TODO",
      estimatedHours: estimatedHours ? Number(estimatedHours) : null,
      actualHours: null,
      deadline: null,
      delayReason: null,
      parentId: parentTaskId,
      projectId: finalProjectId,
      assignedToId: currentUser.id,
      assignees: [currentUser.id],
      tags: [],
      subtasks: [],
      attachments: 0,
      comments: 0,
      progress: 0,
      createdAt: new Date().toISOString().split("T")[0],
    }

    addTask(newTask)
    
    // Reset form
    setTitle("")
    setDescription("")
    setPriority("MEDIUM")
    setEstimatedHours("")
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            {parentTaskId ? t.createSubtask : t.createTask}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {parentTaskId ? t.createSubtask : t.createTask}
            </DialogTitle>
            <DialogDescription>
              {parentTaskId
                ? "Crea una subtarea para dividir el trabajo"
                : "Crea una nueva tarea para tu proyecto"}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="task-title">{t.title}</Label>
              <Input
                id="task-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej: Diseñar pantalla de inicio"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="task-description">{t.description}</Label>
              <Textarea
                id="task-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe la tarea en detalle..."
                rows={3}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="task-priority">{t.priority}</Label>
                <Select
                  value={priority}
                  onValueChange={(value) => setPriority(value as TaskPriority)}
                >
                  <SelectTrigger id="task-priority">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(PRIORITY_MAP).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="task-hours">{t.estimatedHours}</Label>
                <Input
                  id="task-hours"
                  type="number"
                  min="0"
                  value={estimatedHours}
                  onChange={(e) => setEstimatedHours(e.target.value)}
                  placeholder="0"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              {t.cancel}
            </Button>
            <Button type="submit" disabled={!title.trim() || !description.trim()}>
              {t.create}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
