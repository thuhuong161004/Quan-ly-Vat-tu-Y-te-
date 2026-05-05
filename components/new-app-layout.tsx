import { TopNavigation } from '@/components/top-navigation'

export function NewAppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Top Navigation */}
      <TopNavigation />

      {/* Main Content */}
      <main className="flex-1">
        <div className="container mx-auto px-4 py-6 md:px-6">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card py-4 text-center text-sm text-muted-foreground">
        <p>© Bệnh viện Đa khoa khu vực miền núi phía Bắc Quảng Nam</p>
      </footer>
    </div>
  )
}
