"use client"

import { Shield } from "lucide-react"
import { useAppContext } from "@/lib/store"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { UserRole } from "@/lib/types"

const ROLES: { value: UserRole; label: string; desc: string }[] = [
  { value: "ADMIN", label: "Admin", desc: "Full access" },
  { value: "PM", label: "Project Manager", desc: "Manage & approve" },
  { value: "MEMBER", label: "Member", desc: "Execute tasks" },
  { value: "CLIENT", label: "Client", desc: "Read-only" },
]

export function RoleSwitcher() {
  const { currentUser, switchRole } = useAppContext()

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-lg">
      <div className="flex items-center gap-2">
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-accent text-xs font-bold text-foreground">
            {currentUser.avatar}
          </AvatarFallback>
        </Avatar>
        <div className="hidden sm:block">
          <p className="text-xs font-semibold text-foreground leading-none">
            {currentUser.name}
          </p>
          <p className="text-[10px] text-muted-foreground">
            {currentUser.email}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <Shield className="h-3.5 w-3.5 text-muted-foreground" />
        <Select
          value={currentUser.role}
          onValueChange={(value) => switchRole(value as UserRole)}
        >
          <SelectTrigger className="h-8 w-36 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ROLES.map((role) => (
              <SelectItem key={role.value} value={role.value}>
                <div className="flex flex-col">
                  <span className="text-xs font-medium">{role.label}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
