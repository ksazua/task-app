"use client"

import {
  Archive,
  Bell,
  ChevronDown,
  ChevronUp,
  FileText,
  Inbox,
  BarChart3,
  Plus,
  Search,
  Snowflake,
  Users,
} from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { useAppContext } from "@/lib/store"
import { COMPANIES, PROJECTS } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { SidebarProjectTree } from "./sidebar-project-tree"

const NAV_ITEMS = [
  { icon: Inbox, label: "Inbox", id: "inbox" },
  { icon: BarChart3, label: "Reports", id: "reports" },
  { icon: Bell, label: "Notifications", id: "notifications", badge: 2 },
  { icon: FileText, label: "Invoice", id: "invoice" },
  { icon: Archive, label: "Archive", id: "archive" },
] as const

export function SidebarNav() {
  const { sidebarOpen, setSidebarOpen } = useAppContext()
  const [activeNav, setActiveNav] = useState<string>("inbox")

  return (
    <aside
      className={cn(
        "flex h-screen flex-col border-r border-border bg-card transition-all duration-300",
        sidebarOpen ? "w-72" : "w-0 overflow-hidden"
      )}
    >
      {/* Logo / Header */}
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <div className="flex items-center gap-2">
          <Snowflake className="h-6 w-6 text-foreground" />
          <span className="text-lg font-bold text-foreground">Codomo</span>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
          aria-label="Collapse sidebar"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect
              x="1"
              y="1"
              width="14"
              height="14"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <line
              x1="6"
              y1="1"
              x2="6"
              y2="15"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </button>
      </div>

      {/* Create + Search */}
      <div className="flex items-center gap-2 px-4 pb-3">
        <Button
          variant="outline"
          className="flex-1 justify-start gap-2 text-sm font-medium bg-transparent"
          size="sm"
        >
          <Plus className="h-4 w-4" />
          Create project
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground"
          aria-label="Search"
        >
          <Search className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        {/* Nav Items */}
        <nav className="flex flex-col gap-0.5 px-3 pb-4">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveNav(item.id)}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                activeNav === item.id
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              )}
            >
              <item.icon className="h-[18px] w-[18px]" />
              <span className="flex-1 text-left">{item.label}</span>
              {"badge" in item && item.badge && (
                <Badge
                  variant="destructive"
                  className="h-5 min-w-5 justify-center rounded-full px-1.5 text-[10px]"
                >
                  {item.badge}
                </Badge>
              )}
            </button>
          ))}
        </nav>

        {/* Projects Section */}
        <div className="px-3 pb-4">
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Projects
          </p>
          <div className="flex flex-col gap-1">
            {COMPANIES.map((company) => (
              <CompanySection key={company.id} companyId={company.id} />
            ))}
          </div>
        </div>
      </ScrollArea>
    </aside>
  )
}

function CompanySection({ companyId }: { companyId: string }) {
  const { selectedCompanyId, setSelectedCompany, selectedProjectId } =
    useAppContext()
  const company = COMPANIES.find((c) => c.id === companyId)
  const isOpen = selectedCompanyId === companyId
  const companyProjects = PROJECTS.filter((p) =>
    company?.projects.includes(p.id)
  )

  if (!company) return null

  return (
    <div>
      <button
        type="button"
        onClick={() => setSelectedCompany(isOpen ? null : companyId)}
        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-accent/50"
      >
        <Users className="h-4 w-4 text-muted-foreground" />
        <span className="flex-1 text-left">{company.name}</span>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        )}
      </button>

      {isOpen && (
        <SidebarProjectTree
          projects={companyProjects}
          selectedProjectId={selectedProjectId}
        />
      )}
    </div>
  )
}
