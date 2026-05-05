'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { NewAppLayout } from '@/components/new-app-layout'
import { BreadcrumbNav } from '@/components/breadcrumb-nav'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ArrowRight } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { hasPermission } from '@/lib/permissions'
import { mockAllocationRequests, mockRepairRequests } from '@/lib/mock-data'

export default function RequestsPage() {
  const { user, isLoading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [showAllocation, setShowAllocation] = useState(false)
  const [showRepair, setShowRepair] = useState(false)

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login')
    }
  }, [isAuthenticated, isLoading, router])

  // Animation: fade in components one by one
  useEffect(() => {
    const timer1 = setTimeout(() => setShowAllocation(true), 100)
    const timer2 = setTimeout(() => setShowRepair(true), 300)
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  if (isLoading || !isAuthenticated) {
    return null
  }

  const canRequestEquipment = hasPermission(user?.role, 'request_equipment')
  const canRequestRepair = hasPermission(user?.role, 'request_repair')
  const canManageRequests = hasPermission(user?.role, 'allocate_equipment')
  const canManageRepairs = hasPermission(user?.role, 'handle_repair_requests')

  // Get counts for different statuses
  const allocationStats = {
    pending: mockAllocationRequests.filter(r => r.status === 'pending').length,
    approved: mockAllocationRequests.filter(r => r.status === 'approved').length,
    total: mockAllocationRequests.length,
  }

  const repairStats = {
    pending: mockRepairRequests.filter(r => r.status === 'pending').length,
    completed: mockRepairRequests.filter(r => r.status === 'completed').length,
    total: mockRepairRequests.length,
  }

  return (
    <NewAppLayout>
      <div className="space-y-6">
        <BreadcrumbNav 
          items={[
            { label: 'Trang chủ', href: '/' },
            { label: 'Yêu Cầu' }
          ]} 
        />

        <h1 className="text-2xl font-bold tracking-tight">Quản Lý Yêu Cầu</h1>

        {/* Request Cards - Simple Layout like preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Allocation Requests Card */}
          {(canRequestEquipment || canManageRequests) && (
            <div className={`transition-all duration-500 ease-out ${showAllocation ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <Card className="h-full border-l-4 border-l-yellow-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Yêu Cầu Cấp Phát</CardTitle>
                  <CardDescription className="text-xs">
                    Yêu cầu cấp phát thiết bị y tế và vật tư để đáp ứng nhu cầu hoạt động chuyên môn
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                      <p className="text-2xl font-bold text-yellow-700">{allocationStats.pending}</p>
                      <p className="text-xs text-yellow-600 mt-1">Chờ Xử Lý</p>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                      <p className="text-2xl font-bold text-green-700">{allocationStats.approved}</p>
                      <p className="text-xs text-green-600 mt-1">Được Phê Duyệt</p>
                    </div>
                  </div>

                  <Button 
                    variant="ghost"
                    className="w-full justify-center text-yellow-700 hover:text-yellow-800 hover:bg-yellow-50 gap-2"
                    onClick={() => router.push('/requests/allocations')}
                  >
                    Xem Chi Tiết
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Repair Requests Card */}
          {(canRequestRepair || canManageRepairs) && (
            <div className={`transition-all duration-500 ease-out ${showRepair ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <Card className="h-full border-l-4 border-l-red-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Yêu Cầu Sửa Chữa</CardTitle>
                  <CardDescription className="text-xs">
                    Yêu cầu sửa chữa khi phát hiện thiết bị y tế gặp sự cố trong quá trình sử dụng
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                      <p className="text-2xl font-bold text-red-700">{repairStats.pending}</p>
                      <p className="text-xs text-red-600 mt-1">Đang Xử Lý</p>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                      <p className="text-2xl font-bold text-blue-700">{repairStats.completed}</p>
                      <p className="text-xs text-blue-600 mt-1">Hoàn Thành</p>
                    </div>
                  </div>

                  <Button 
                    variant="ghost"
                    className="w-full justify-center text-red-700 hover:text-red-800 hover:bg-red-50 gap-2"
                    onClick={() => router.push('/requests/repairs')}
                  >
                    Xem Chi Tiết
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {!canRequestEquipment && !canRequestRepair && !canManageRequests && !canManageRepairs && (
          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="pt-6">
              <p className="text-amber-900 text-sm">
                Vai trò của bạn không có quyền truy cập chức năng này.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </NewAppLayout>
  )
}
