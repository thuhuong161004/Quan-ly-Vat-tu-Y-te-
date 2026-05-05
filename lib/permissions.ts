import { UserRole, rolePermissions } from './mock-data'

export function hasPermission(userRole: UserRole | null | undefined, requiredPermission: string): boolean {
  if (!userRole) return false
  const permissions = rolePermissions[userRole] || []
  return permissions.includes(requiredPermission)
}

export function hasAnyPermission(userRole: UserRole | null | undefined, permissions: string[]): boolean {
  if (!userRole) return false
  const userPermissions = rolePermissions[userRole] || []
  return permissions.some((p) => userPermissions.includes(p))
}

export function hasAllPermissions(userRole: UserRole | null | undefined, permissions: string[]): boolean {
  if (!userRole) return false
  const userPermissions = rolePermissions[userRole] || []
  return permissions.every((p) => userPermissions.includes(p))
}

export function getRoleLabel(role: UserRole | null | undefined): string {
  const labels: Record<UserRole, string> = {
    healthcare_staff: 'Nhân Viên Y Tế',
    warehouse_staff: 'Nhân Viên Kho',
    equipment_manager: 'Quản Lý Thiết Bị',
    leadership: 'Ban Lãnh Đạo',
    admin: 'Quản Trị Viên',
  }
  return role ? labels[role] : 'Không Xác Định'
}

export function getRoleColor(role: UserRole | null | undefined): string {
  const colors: Record<UserRole, string> = {
    healthcare_staff: 'bg-blue-100 text-blue-800',
    warehouse_staff: 'bg-green-100 text-green-800',
    equipment_manager: 'bg-purple-100 text-purple-800',
    leadership: 'bg-orange-100 text-orange-800',
    admin: 'bg-red-100 text-red-800',
  }
  return role ? colors[role] : 'bg-gray-100 text-gray-800'
}
