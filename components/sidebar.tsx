'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Package,
  Boxes,
  Wrench,
  ClipboardList,
  BarChart3,
  LogOut,
  Settings,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
  description?: string
}

const navItems: NavItem[] = [
  {
    label: 'Bảng Điều Khiển',
    href: '/dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    description: 'Tổng quan hệ thống',
  },
  {
    label: 'Thiết Bị Y Tế',
    href: '/equipment',
    icon: <Package className="w-5 h-5" />,
    description: 'Quản lý thiết bị',
  },
  {
    label: 'Vật Tư & Kho',
    href: '/supplies',
    icon: <Boxes className="w-5 h-5" />,
    description: 'Quản lý tồn kho',
  },
  {
    label: 'Bảo Trì & Sửa Chữa',
    href: '/maintenance',
    icon: <Wrench className="w-5 h-5" />,
    description: 'Lịch bảo trì',
  },
  {
    label: 'Yêu Cầu',
    href: '/requests',
    icon: <ClipboardList className="w-5 h-5" />,
    description: 'Quản lý yêu cầu',
  },
  {
    label: 'Báo Cáo',
    href: '/reports',
    icon: <BarChart3 className="w-5 h-5" />,
    description: 'Thống kê & báo cáo',
  },
]

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      {/* Mobile Toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 md:hidden z-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </Button>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 h-screen w-64 bg-primary text-primary-foreground transition-transform duration-300 flex flex-col',
          'md:translate-x-0 md:static',
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
      >
        {/* Header */}
        <div className="p-6 border-b border-primary/20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center font-bold">
              WMS
            </div>
            <div>
              <h1 className="font-bold text-lg">WMS Bệnh Viện</h1>
              <p className="text-xs opacity-75">Quảng Nam</p>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href}>
                <div
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer',
                    isActive
                      ? 'bg-accent text-accent-foreground'
                      : 'hover:bg-primary/80 text-primary-foreground/90'
                  )}
                >
                  {item.icon}
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.label}</p>
                    {item.description && (
                      <p className="text-xs opacity-70">{item.description}</p>
                    )}
                  </div>
                </div>
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-primary/20 p-4 space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-start text-primary-foreground hover:bg-primary/80"
          >
            <Settings className="w-5 h-5 mr-2" />
            Cài Đặt
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start text-primary-foreground hover:bg-primary/80"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Đăng Xuất
          </Button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
