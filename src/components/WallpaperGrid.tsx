'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Heart, Download, Eye, Share2 } from 'lucide-react'

// Sample wallpaper data
const sampleWallpapers = [
  {
    id: 1,
    title: "Mountain Sunrise",
    category: "Nature",
    resolution: "4K",
    downloads: 1245,
    likes: 89,
    tags: ["mountains", "sunrise", "landscape"],
    height: 280,
    gradient: "from-orange-400 to-pink-500"
  },
  {
    id: 2,
    title: "Abstract Geometry",
    category: "Abstract",
    resolution: "4K",
    downloads: 967,
    likes: 156,
    tags: ["abstract", "geometry", "colorful"],
    height: 320,
    gradient: "from-blue-500 to-purple-600"
  },
  {
    id: 3,
    title: "Forest Path",
    category: "Nature",
    resolution: "4K",
    downloads: 2134,
    likes: 203,
    tags: ["forest", "path", "trees"],
    height: 260,
    gradient: "from-green-500 to-teal-600"
  },
  {
    id: 4,
    title: "City Lights",
    category: "Urban",
    resolution: "4K",
    downloads: 1876,
    likes: 134,
    tags: ["city", "lights", "night"],
    height: 340,
    gradient: "from-indigo-500 to-blue-700"
  },
  {
    id: 5,
    title: "Ocean Waves",
    category: "Nature",
    resolution: "4K",
    downloads: 1543,
    likes: 167,
    tags: ["ocean", "waves", "blue"],
    height: 300,
    gradient: "from-cyan-400 to-blue-600"
  },
  {
    id: 6,
    title: "Space Nebula",
    category: "Space",
    resolution: "4K",
    downloads: 2867,
    likes: 289,
    tags: ["space", "nebula", "stars"],
    height: 380,
    gradient: "from-purple-600 to-pink-600"
  },
  {
    id: 7,
    title: "Desert Dunes",
    category: "Nature",
    resolution: "4K",
    downloads: 934,
    likes: 78,
    tags: ["desert", "dunes", "sand"],
    height: 240,
    gradient: "from-yellow-400 to-orange-500"
  },
  {
    id: 8,
    title: "Minimalist Design",
    category: "Abstract",
    resolution: "4K",
    downloads: 1456,
    likes: 123,
    tags: ["minimal", "clean", "modern"],
    height: 290,
    gradient: "from-gray-400 to-gray-600"
  },
  {
    id: 9,
    title: "Cherry Blossoms",
    category: "Nature",
    resolution: "4K",
    downloads: 1789,
    likes: 198,
    tags: ["flowers", "spring", "pink"],
    height: 350,
    gradient: "from-pink-300 to-rose-400"
  },
  {
    id: 10,
    title: "Tech Circuit",
    category: "Technology",
    resolution: "4K",
    downloads: 1234,
    likes: 145,
    tags: ["tech", "circuit", "digital"],
    height: 270,
    gradient: "from-emerald-500 to-cyan-500"
  },
  {
    id: 11,
    title: "Aurora Borealis",
    category: "Nature",
    resolution: "4K",
    downloads: 3456,
    likes: 345,
    tags: ["aurora", "northern lights", "sky"],
    height: 360,
    gradient: "from-green-400 to-blue-500"
  },
  {
    id: 12,
    title: "Modern Architecture",
    category: "Architecture",
    resolution: "4K",
    downloads: 987,
    likes: 89,
    tags: ["building", "modern", "architecture"],
    height: 310,
    gradient: "from-slate-500 to-zinc-600"
  }
]

export default function WallpaperGrid() {
  const [likedWallpapers, setLikedWallpapers] = useState<number[]>([])

  const toggleLike = (id: number) => {
    setLikedWallpapers(prev =>
      prev.includes(id)
        ? prev.filter(wallpaperId => wallpaperId !== id)
        : [...prev, id]
    )
  }

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Featured Wallpapers</h2>
          <p className="text-gray-600 mt-1">Discover our handpicked collection of stunning wallpapers</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">Latest</Button>
          <Button variant="outline" size="sm">Popular</Button>
          <Button variant="outline" size="sm">Top Rated</Button>
        </div>
      </div>

      {/* Masonry Grid */}
      <div className="masonry-grid">
        {sampleWallpapers.map((wallpaper) => (
          <div key={wallpaper.id} className="masonry-item group">
            <div className="relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              {/* Wallpaper Preview */}
              <div
                className={`relative bg-gradient-to-br ${wallpaper.gradient} aspect-auto overflow-hidden`}
                style={{ height: `${wallpaper.height}px` }}
              >
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-3">
                    <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white">
                      <Eye className="w-4 h-4 mr-2" />
                      Preview
                    </Button>
                    <Button size="sm" className="bg-violet-600 hover:bg-violet-700">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>

                {/* Category Badge */}
                <Badge className="absolute top-3 left-3 bg-white/90 text-gray-700 hover:bg-white">
                  {wallpaper.category}
                </Badge>

                {/* Resolution Badge */}
                <Badge variant="secondary" className="absolute top-3 right-3 bg-black/50 text-white border-0">
                  {wallpaper.resolution}
                </Badge>
              </div>

              {/* Wallpaper Info */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{wallpaper.title}</h3>
                    <div className="flex flex-wrap gap-1">
                      {wallpaper.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Stats and Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <Download className="w-4 h-4 mr-1" />
                      {wallpaper.downloads.toLocaleString()}
                    </span>
                    <span className="flex items-center">
                      <Heart className="w-4 h-4 mr-1" />
                      {wallpaper.likes}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`w-8 h-8 ${
                        likedWallpapers.includes(wallpaper.id)
                          ? 'text-red-500 hover:text-red-600'
                          : 'text-gray-400 hover:text-red-500'
                      }`}
                      onClick={() => toggleLike(wallpaper.id)}
                    >
                      <Heart className={`w-4 h-4 ${likedWallpapers.includes(wallpaper.id) ? 'fill-current' : ''}`} />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-8 h-8 text-gray-400 hover:text-gray-600">
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="text-center pt-8">
        <Button size="lg" variant="outline" className="px-8">
          Load More Wallpapers
        </Button>
      </div>
    </div>
  )
}
