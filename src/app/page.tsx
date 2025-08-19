import Header from '@/components/Header'
import Hero from '@/components/Hero'
import WallpaperGrid from '@/components/WallpaperGrid'
import Sidebar from '@/components/Sidebar'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50">
      <Header />
      <main className="relative">
        <Hero />
        <div className="container mx-auto px-4 py-8">
          <div className="flex gap-6">
            <div className="flex-1">
              <WallpaperGrid />
            </div>
            <aside className="hidden lg:block w-80">
              <Sidebar />
            </aside>
          </div>
        </div>
      </main>
    </div>
  )
}
