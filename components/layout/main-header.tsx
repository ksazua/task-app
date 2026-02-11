"use client"

import React from "react"

import {
  Filter,
  LayoutGrid,
  List,
  Search,
  Table2,
  ListChecks,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useAppContext } from "@/lib/store"
import { PROJECTS } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { t } from "@/lib/translations"
import { CreateTaskDialog } from "@/components/dialogs/create-task-dialog"
import type { ViewType } from "@/lib/types"

const VIEW_TABS: { id: ViewType; label: string; icon: React.ElementType }[] = [
  { id: "board", label: "Tablero", icon: LayoutGrid },
  { id: "todo", label: "Por hacer", icon: ListChecks },
  { id: "table", label: "Tabla", icon: Table2 },
  { id: "list", label: "Lista", icon: List },
]

export function MainHeader() {
  const {
    selectedProjectId,
    activeView,
    setActiveView,
    searchQuery,
    setSearchQuery,
  } = useAppContext()

  const project = PROJECTS.find((p) => p.id === selectedProjectId)

  return (
    <header className="flex flex-col gap-4 border-b border-border bg-card px-6 pb-0 pt-5">
      {/* Title + Actions */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {project?.name || "Todas las tareas"}
        </h1>
        {project && <CreateTaskDialog />}
      </div>

      {/* Tab bar + search + filter */}
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* View Tabs */}
        <div className="flex items-center">
          {VIEW_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveView(tab.id)}
              className={cn(
                "relative flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-colors",
                activeView === tab.id
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab.label}
              {activeView === tab.id && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-foreground" />
              )}
            </button>
          ))}
        </div>

        {/* Search + Filter */}
        <div className="flex items-center gap-2 pb-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t.search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-48 border-border bg-background pl-9 text-sm lg:w-64"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 text-sm font-medium bg-transparent"
          >
            <Filter className="h-3.5 w-3.5" />
            {t.filter}
          </Button>
        </div>
      </div>
    </header>
  )
}
