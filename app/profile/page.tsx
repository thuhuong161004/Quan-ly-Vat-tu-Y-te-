'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { NewAppLayout } from '@/components/new-app-layout'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BreadcrumbNav } from '@/components/breadcrumb-nav'

export default function ProfilePage() {
  const router = useRouter()
  const { user, isLoading, isAuthenticated } = useAuth()
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login')
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading || !isAuthenticated || !user) {
    return null
  }

  const initials = user.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'NV'

  return (
    <NewAppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={[{ label: 'Trang chủ' }, { label: 'Hồ Sơ Người Dùng' }]} />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Hồ Sơ Cá Nhân</h1>
            <p className="text-muted-foreground">Xem và quản lý thông tin cá nhân của bạn</p>
          </div>
          <Button className="w-full sm:w-auto bg-green-600 hover:bg-green-700">
            Chỉnh Sửa
          </Button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Avatar Card */}
          <Card className="lg:col-span-1">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-32 h-32 bg-blue-500 rounded-full flex items-center justify-center mb-4">
                  <span className="text-4xl font-bold text-white">{initials}</span>
                </div>
                <h2 className="text-xl font-bold">{user.name}</h2>
                <p className="text-sm text-muted-foreground">{user.email}</p>
                <span className="inline-block mt-3 px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                  Nhân Viên Y Tế
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Right: User Info */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Thông Tin Cá Nhân</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-muted-foreground">Họ và Tên</label>
                <p className="text-gray-900 font-medium">{user.name}</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground">Email</label>
                <p className="text-gray-900 font-medium">{user.email}</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground">Số Điện Thoại</label>
                <p className="text-gray-900 font-medium">0901234567</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground">Phòng Ban</label>
                <p className="text-gray-900 font-medium">Phòng Khám Tim Mạch</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground">Vai Trò</label>
                <p className="text-gray-900 font-medium">Nhân Viên Y Tế</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Security Section */}
        <Card>
          <CardHeader>
            <CardTitle>Bảo Mật & Tài Khoản</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Change Password */}
            <div className="flex items-start justify-between pb-6 border-b">
              <div>
                <h3 className="font-semibold">Mật Khẩu</h3>
                <p className="text-xs text-muted-foreground mt-1">Thay đổi mật khẩu để bảo vệ tài khoản</p>
              </div>
              <button className="text-blue-600 hover:underline text-sm font-medium">
                Thay Đổi Mật Khẩu
              </button>
            </div>

            {/* Delete Account */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-red-600">Xóa Tài Khoản</h3>
                <p className="text-xs text-muted-foreground mt-1">Xóa vĩnh viễn tài khoản và tất cả dữ liệu liên quan</p>
              </div>
              <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                Xóa
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </NewAppLayout>
  )
}
