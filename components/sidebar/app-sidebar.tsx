"use client"

import * as React from "react"
import {
  Inbox,
  BarChart3,
  Bell,
  FileText,
  Archive,
  Building2,
  Folder,
  Settings2,
  Users,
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
} from "@/components/ui/sidebar"
import { useAppContext } from "@/lib/store"
import { COMPANIES, PROJECTS } from "@/lib/mock-data"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { currentUser, companies } = useAppContext()

  const teams = COMPANIES.map((company) => ({
    name: company.name,
    logo: Building2,
    plan: "Enterprise",
  }))

  const navMain = [
    {
      title: "Platform",
      url: "#",
      icon: Inbox,
      isActive: true,
      items: [
        {
          title: "Inbox",
          url: "#",
        },
        {
          title: "Reports",
          url: "#",
        },
        {
          title: "Notifications",
          url: "#",
        },
      ],
    },
    {
      title: "Projects",
      url: "#",
      icon: Folder,
      items: PROJECTS.slice(0, 5).map((project) => ({
        title: project.name,
        url: "#",
      })),
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "#",
        },
        {
          title: "Team",
          url: "#",
        },
        {
          title: "Billing",
          url: "#",
        },
      ],
    },
  ]

  const projectsData = COMPANIES.flatMap((company) =>
    company.projects.map((projectId) => {
      const project = PROJECTS.find((p) => p.id === projectId)
      return project
        ? {
            name: project.name,
            url: "#",
            icon: Folder,
          }
        : null
    })
  ).filter((p) => p !== null) as { name: string; url: string; icon: any }[]

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMain} />
        <NavProjects projects={projectsData.slice(0, 3)} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser
          user={{
            name: currentUser.name,
            email: currentUser.email,
            avatar: currentUser.avatar || "/avatars/default.jpg",
          }}
        />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
