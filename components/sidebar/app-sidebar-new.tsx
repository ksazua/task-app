"use client"

import * as React from "react"
import {
  LayoutDashboard,
  Inbox,
  BarChart3,
  Bell,
  FileText,
  Archive,
  Building2,
  Folder,
  FolderKanban,
  Code,
  Smartphone,
  Globe,
  Plus,
} from "lucide-react"

import { NavMain } from "@/components/sidebar/nav-main"
import { NavProjects } from "@/components/sidebar/nav-projects"
import { NavUser } from "@/components/sidebar/nav-user"
import { TeamSwitcher } from "@/components/sidebar/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupAction,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useAppContext } from "@/lib/store"
import { t } from "@/lib/translations"
import { CreateProjectDialog } from "@/components/dialogs/create-project-dialog"
import { hasPermission } from "@/lib/permissions"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const {
    currentUser,
    companies,
    projects,
    selectedCompanyId,
    setSelectedCompany,
    setSelectedProject,
    selectedProjectId,
  } = useAppContext()

  const canCreateProject = hasPermission(currentUser.role, "canCreateProject")

  // Prepare teams data
  const teams = companies.map((company) => ({
    name: company.name,
    logo: Building2,
    plan: company.id,
    id: company.id,
  }))

  const activeTeam = teams.find((t) => t.id === selectedCompanyId) || teams[0]

  // Departments (Módulos)
  const departments = [
    {
      title: t.webDevelopment,
      url: "#",
      icon: Code,
      isActive: true,
      items: projects
        .filter((p) => p.companyId === selectedCompanyId && p.tags?.includes("web"))
        .slice(0, 3)
        .map((p) => ({
          title: p.name,
          url: `#${p.id}`,
          onClick: () => setSelectedProject(p.id),
        })),
    },
    {
      title: t.mobileDevelopment,
      url: "#",
      icon: Smartphone,
      items: projects
        .filter((p) => p.companyId === selectedCompanyId && p.tags?.includes("mobile"))
        .slice(0, 3)
        .map((p) => ({
          title: p.name,
          url: `#${p.id}`,
          onClick: () => setSelectedProject(p.id),
        })),
    },
    {
      title: t.marketing,
      url: "#",
      icon: Globe,
      items: projects
        .filter((p) => p.companyId === selectedCompanyId && p.tags?.includes("marketing"))
        .slice(0, 3)
        .map((p) => ({
          title: p.name,
          url: `#${p.id}`,
          onClick: () => setSelectedProject(p.id),
        })),
    },
  ]

  // All projects for the selected company
  const companyProjects = projects
    .filter((p) => p.companyId === selectedCompanyId)
    .map((p) => ({
      name: p.name,
      url: `#${p.id}`,
      icon: p.color === "blue" ? FolderKanban : Folder,
      onClick: () => setSelectedProject(p.id),
    }))

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher
          teams={teams}
          activeTeam={activeTeam}
          onTeamChange={(teamId) => setSelectedCompany(teamId)}
        />
      </SidebarHeader>
      <SidebarContent>
        {/* Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Navegación</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <LayoutDashboard />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Inbox />
                <span>{t.inbox}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <BarChart3 />
                <span>{t.reports}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Bell />
                <span>{t.notifications}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <FileText />
                <span>{t.invoice}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Archive />
                <span>{t.archive}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        {/* Departments/Modules */}
        <NavMain items={departments} />

        {/* Projects */}
        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
          <SidebarGroupLabel>{t.projects}</SidebarGroupLabel>
          {canCreateProject && (
            <SidebarGroupAction>
              <CreateProjectDialog
                trigger={
                  <button type="button" className="flex items-center justify-center">
                    <Plus className="h-4 w-4" />
                    <span className="sr-only">{t.createProject}</span>
                  </button>
                }
              />
            </SidebarGroupAction>
          )}
          <NavProjects projects={companyProjects} />
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={currentUser} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
