'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { NewAppLayout } from '@/components/new-app-layout'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BreadcrumbNav } from '@/components/breadcrumb-nav'
import { AlertCircle, Check, Bell, Lock, Palette } from 'lucide-react'

export default function SettingsPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [showSuccess, setShowSuccess] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    maintenanceAlerts: true,
    inventoryAlerts: true,
    requestNotifications: true,
    theme: 'light' as 'light' | 'dark' | 'auto',
    language: 'vi' as 'vi' | 'en',
    twoFactorAuth: false,
  })

  if (!user) {
    return (
      <NewAppLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <Card className="w-full max-w-md">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-red-600">
                <AlertCircle className="w-5 h-5" />
                <p>Vui lòng đăng nhập để truy cập cài đặt</p>
              </div>
              <Button
                onClick={() => router.push('/auth/login')}
                className="w-full mt-4"
              >
                Đăng Nhập
              </Button>
            </CardContent>
          </Card>
        </div>
      </NewAppLayout>
    )
  }

  const handleToggle = (key: string) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev],
    }))
  }

  const handleChange = (key: string, value: string) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const handleSave = async () => {
    // Simulate saving to API
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSuccessMessage('Cài đặt đã được lưu thành công')
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  return (
    <NewAppLayout>
      <div className="space-y-6">
        {/* Breadcrumb */}
        <BreadcrumbNav items={[{ label: 'Cài Đặt' }]} />

        {/* Success Message */}
        {showSuccess && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex gap-3">
            <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-green-900">Thành công</p>
              <p className="text-sm text-green-800">{successMessage}</p>
            </div>
          </div>
        )}

        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Cài Đặt Hệ Thống</h1>
          <p className="text-muted-foreground mt-2">
            Quản lý các tùy chọn và sở thích của bạn
          </p>
        </div>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              <CardTitle>Thông Báo</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Email Notifications */}
            <div className="flex items-center justify-between pb-4 border-b">
              <div>
                <p className="font-medium">Thông báo qua Email</p>
                <p className="text-sm text-muted-foreground">
                  Nhận cập nhật qua email
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={() => handleToggle('emailNotifications')}
                className="w-5 h-5 cursor-pointer"
              />
            </div>

            {/* SMS Notifications */}
            <div className="flex items-center justify-between pb-4 border-b">
              <div>
                <p className="font-medium">Thông báo qua SMS</p>
                <p className="text-sm text-muted-foreground">
                  Nhận cảnh báo khẩn cấp qua tin nhắn SMS
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.smsNotifications}
                onChange={() => handleToggle('smsNotifications')}
                className="w-5 h-5 cursor-pointer"
              />
            </div>

            {/* Push Notifications */}
            <div className="flex items-center justify-between pb-4 border-b">
              <div>
                <p className="font-medium">Thông báo đẩy</p>
                <p className="text-sm text-muted-foreground">
                  Nhận thông báo trong trình duyệt
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.pushNotifications}
                onChange={() => handleToggle('pushNotifications')}
                className="w-5 h-5 cursor-pointer"
              />
            </div>

            {/* Maintenance Alerts */}
            <div className="flex items-center justify-between pb-4 border-b">
              <div>
                <p className="font-medium">Cảnh báo bảo trì</p>
                <p className="text-sm text-muted-foreground">
                  Cảnh báo khi thiết bị cần bảo trì
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.maintenanceAlerts}
                onChange={() => handleToggle('maintenanceAlerts')}
                className="w-5 h-5 cursor-pointer"
              />
            </div>

            {/* Inventory Alerts */}
            <div className="flex items-center justify-between pb-4 border-b">
              <div>
                <p className="font-medium">Cảnh báo tồn kho</p>
                <p className="text-sm text-muted-foreground">
                  Cảnh báo khi vật tư sắp hết hoặc hết hạn
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.inventoryAlerts}
                onChange={() => handleToggle('inventoryAlerts')}
                className="w-5 h-5 cursor-pointer"
              />
            </div>

            {/* Request Notifications */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Thông báo yêu cầu</p>
                <p className="text-sm text-muted-foreground">
                  Thông báo khi có yêu cầu mới hoặc cập nhật
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.requestNotifications}
                onChange={() => handleToggle('requestNotifications')}
                className="w-5 h-5 cursor-pointer"
              />
            </div>
          </CardContent>
        </Card>

        {/* Display Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Palette className="w-5 h-5" />
              <CardTitle>Giao Diện</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Theme */}
            <div className="pb-4 border-b">
              <label className="block text-sm font-medium mb-3">Chế độ hiển thị</label>
              <div className="flex gap-3">
                {['light', 'dark', 'auto'].map((theme) => (
                  <label key={theme} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="theme"
                      value={theme}
                      checked={settings.theme === theme}
                      onChange={(e) => handleChange('theme', e.target.value)}
                    />
                    <span className="text-sm capitalize">
                      {theme === 'light' ? 'Sáng' : theme === 'dark' ? 'Tối' : 'Tự Động'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Language */}
            <div>
              <label className="block text-sm font-medium mb-3">Ngôn ngữ</label>
              <div className="flex gap-3">
                {['vi', 'en'].map((lang) => (
                  <label key={lang} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="language"
                      value={lang}
                      checked={settings.language === lang}
                      onChange={(e) => handleChange('language', e.target.value)}
                    />
                    <span className="text-sm">
                      {lang === 'vi' ? 'Tiếng Việt' : 'English'}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5" />
              <CardTitle>Bảo Mật</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Two Factor Auth */}
            <div className="flex items-center justify-between pb-4 border-b">
              <div>
                <p className="font-medium">Xác thực hai yếu tố</p>
                <p className="text-sm text-muted-foreground">
                  Bảo vệ tài khoản của bạn bằng xác thực hai bước
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.twoFactorAuth}
                onChange={() => handleToggle('twoFactorAuth')}
                className="w-5 h-5 cursor-pointer"
                disabled
              />
            </div>

            {/* Active Sessions */}
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Phiên hoạt động</p>
                  <p className="text-sm text-muted-foreground">
                    Quản lý các thiết bị và phiên đăng nhập của bạn
                  </p>
                </div>
                <Button variant="outline" disabled>
                  Quản Lý
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex gap-3">
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
            Lưu Cài Đặt
          </Button>
          <Button variant="outline">
            Đặt Lại Mặc Định
          </Button>
        </div>
      </div>
    </NewAppLayout>
  )
}
