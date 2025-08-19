'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Download, Sparkles } from 'lucide-react'

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle search logic here
    console.log('Searching for:', searchQuery)
  }

  return (
    <section className="relative hero-background min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/15 rounded-full blur-lg animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        {/* Hero Badge */}
        <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
          <Sparkles className="w-4 h-4 text-yellow-300" />
          <span className="text-sm font-medium">10,000+ Premium Wallpapers</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Beautiful{' '}
          <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
            HD Wallpapers
          </span>
          <br />
          for Every Device
        </h1>

        {/* Hero Subtitle */}
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Discover stunning high-resolution wallpapers for your desktop, mobile, and tablet.
          Free downloads, curated collections, and new additions daily.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search for nature, space, abstract, cars..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-32 h-14 text-lg bg-white/95 backdrop-blur-sm border-white/20 focus:border-white/40 rounded-2xl shadow-lg"
            />
            <Button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-10 px-6 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 rounded-xl font-medium"
            >
              Search
            </Button>
          </div>
        </form>

        {/* Popular Tags */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {['Nature', 'Space', 'Abstract', 'Cars', 'Animals', 'Architecture'].map((tag) => (
            <Button
              key={tag}
              variant="outline"
              className="bg-white/20 hover:bg-white/30 border-white/30 text-white hover:text-white rounded-full px-4 py-2 text-sm font-medium backdrop-blur-sm transition-all duration-200"
            >
              {tag}
            </Button>
          ))}
        </div>

        {/* Stats */}
        <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 text-white/90">
          <div className="flex items-center space-x-2">
            <Download className="w-5 h-5" />
            <span className="text-sm">1M+ Downloads</span>
          </div>
          <div className="hidden md:block w-1 h-1 bg-white/50 rounded-full"></div>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm">4K Quality</span>
          </div>
          <div className="hidden md:block w-1 h-1 bg-white/50 rounded-full"></div>
          <div className="flex items-center space-x-2">
            <span className="text-sm">📱 All Devices</span>
          </div>
        </div>
      </div>

      {/* Floating animation elements */}
      <div className="absolute top-20 left-20 w-8 h-8 bg-white/30 rounded-lg rotate-45 float-animation"></div>
      <div className="absolute bottom-32 right-32 w-6 h-6 bg-yellow-300/50 rounded-full float-animation delay-300"></div>
      <div className="absolute top-32 right-20 w-4 h-4 bg-pink-300/50 rounded-full float-animation delay-700"></div>
    </section>
  )
}
