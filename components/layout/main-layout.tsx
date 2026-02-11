"use client"

import { ChevronRight } from "lucide-react"
import { useAppContext } from "@/lib/store"
import { COMPANIES, PROJECTS } from "@/lib/mock-data"
import { AppSidebar } from "@/components/sidebar/app-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { MainHeader } from "./main-header"
import { MainContent } from "./main-content"
import { TaskDetailPanel } from "@/components/tasks/task-detail-panel"

export function MainLayout() {
  const { selectedTaskId, selectedProjectId, selectedCompanyId } = useAppContext()
  const project = PROJECTS.find((p) => p.id === selectedProjectId)
  const company = COMPANIES.find((c) => c.id === selectedCompanyId)

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="min-w-0 overflow-hidden">
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            {/* Breadcrumb */}
            <nav className="flex items-center gap-1 text-sm text-muted-foreground">
              {company && <span>{company.name}</span>}
              {project && (
                <>
                  <ChevronRight className="h-3.5 w-3.5" />
                  <span className="font-medium text-foreground">
                    {project.name}
                  </span>
                </>
              )}
            </nav>
          </div>
        </header>
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <MainHeader />
          <MainContent />
        </div>
      </SidebarInset>

      {/* Task Detail Panel (slide-over) */}
      {selectedTaskId && <TaskDetailPanel />}
    </SidebarProvider>
  )
}
