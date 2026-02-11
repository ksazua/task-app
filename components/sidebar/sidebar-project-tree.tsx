"use client"

import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAppContext } from "@/lib/store"
import type { Project } from "@/lib/types"

interface SidebarProjectTreeProps {
  projects: Project[]
  selectedProjectId: string | null
}

export function SidebarProjectTree({
  projects,
  selectedProjectId,
}: SidebarProjectTreeProps) {
  const { setSelectedProject } = useAppContext()

  return (
    <div className="ml-4 flex flex-col gap-0.5 border-l border-border pl-2">
      {projects.map((project) => (
        <button
          key={project.id}
          type="button"
          onClick={() => setSelectedProject(project.id)}
          className={cn(
            "flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm transition-colors",
            selectedProjectId === project.id
              ? "bg-accent font-medium text-foreground"
              : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
          )}
        >
          <span
            className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
            style={{ backgroundColor: project.color }}
            aria-hidden="true"
          />
          <span className="truncate">{project.name}</span>
        </button>
      ))}
      <button
        type="button"
        className="flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm text-muted-foreground hover:bg-accent/50 hover:text-foreground"
      >
        <Plus className="h-3.5 w-3.5" />
        <span>Create new issue</span>
      </button>
    </div>
  )
}
