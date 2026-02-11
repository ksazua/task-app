// ============================================================
// Permissions - Single Responsibility: Role-based access control
// Open/Closed: Easy to extend with new roles
// ============================================================

import type { RolePermissions, UserRole } from "./types"

const ROLE_PERMISSIONS: Record<UserRole, RolePermissions> = {
  ADMIN: {
    canCreateTask: true,
    canEditTask: true,
    canDeleteTask: true,
    canAssignTask: true,
    canApproveTask: true,
    canInviteGuest: true,
    canViewReports: true,
    canManageUsers: true,
  },
  PM: {
    canCreateTask: true,
    canEditTask: true,
    canDeleteTask: true,
    canAssignTask: true,
    canApproveTask: true,
    canInviteGuest: true,
    canViewReports: true,
    canManageUsers: false,
  },
  MEMBER: {
    canCreateTask: true,
    canEditTask: true,
    canDeleteTask: false,
    canAssignTask: false,
    canApproveTask: false,
    canInviteGuest: false,
    canViewReports: false,
    canManageUsers: false,
  },
  CLIENT: {
    canCreateTask: false,
    canEditTask: false,
    canDeleteTask: false,
    canAssignTask: false,
    canApproveTask: false,
    canInviteGuest: false,
    canViewReports: false,
    canManageUsers: false,
  },
}

export function getPermissions(role: UserRole): RolePermissions {
  return ROLE_PERMISSIONS[role]
}

export function hasPermission(
  role: UserRole,
  permission: keyof RolePermissions
): boolean {
  return ROLE_PERMISSIONS[role][permission]
}
