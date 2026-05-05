'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'

export default function RegisterPage() {
  const router = useRouter()
  const { register } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    name: 'Nguyễn Văn A',
    email: 'user@hospital.com',
    role: 'healthcare_staff',
    department: 'VD: Phòng Khám Tim Mạch',
    password: '',
    confirmPassword: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Mật khẩu không khớp')
      return
    }

    setIsLoading(true)
    try {
      await register(formData.name, formData.email, formData.password, formData.role, formData.department)
      router.push('/auth/login')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đăng ký thất bại')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <div className="p-8 space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Đăng Ký Tài Khoản</h1>
            <p className="text-gray-600 mt-2">Hệ Thống Quản Lý Thiết Bị & Vật Tư Y Tế</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Họ và Tên</label>
              <Input
                name="name"
                placeholder="Nguyễn Văn A"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Email</label>
              <Input
                type="email"
                name="email"
                placeholder="user@hospital.com"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Vai Trò</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isLoading}
              >
                <option value="healthcare_staff">Nhân Viên Y Tế</option>
                <option value="warehouse_staff">Nhân Viên Kho Vật Tư</option>
                <option value="equipment_manager">Quản Lý Thiết Bị</option>
                <option value="leadership">Ban Lãnh Đạo</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Phòng Ban / Bộ Phận</label>
              <Input
                name="department"
                placeholder="VD: Phòng Khám Tim Mạch"
                value={formData.department}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Mật Khẩu</label>
              <Input
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Xác Nhận Mật Khẩu</label>
              <Input
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                disabled={isLoading}
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 h-auto"
            >
              {isLoading ? 'Đang đăng ký...' : 'Đăng Ký'}
            </Button>
          </form>

          <div className="text-center text-sm">
            <span className="text-gray-600">Đã có tài khoản? </span>
            <Link href="/auth/login" className="text-blue-600 hover:underline font-semibold">
              Đăng Nhập Tại Đây
            </Link>
          </div>
        </div>
      </Card>
    </div>
  )
}
