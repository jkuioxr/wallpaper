'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Mountain,
  Palette,
  Building2,
  Car,
  Gamepad2,
  Plane,
  TrendingUp,
  Clock,
  Star,
  Users,
  Download,
  Eye
} from 'lucide-react'

const categories = [
  { name: 'Nature', icon: Mountain, count: 2834, color: 'text-green-600' },
  { name: 'Abstract', icon: Palette, count: 1567, color: 'text-purple-600' },
  { name: 'Architecture', icon: Building2, count: 892, color: 'text-blue-600' },
  { name: 'Cars', icon: Car, count: 1234, color: 'text-red-600' },
  { name: 'Gaming', icon: Gamepad2, count: 756, color: 'text-orange-600' },
  { name: 'Travel', icon: Plane, count: 643, color: 'text-cyan-600' },
]

const trendingWallpapers = [
  {
    id: 1,
    title: "Cosmic Nebula 4K",
    views: "12.5K",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    id: 2,
    title: "Mountain Lake Sunset",
    views: "8.9K",
    gradient: "from-orange-400 to-red-500"
  },
  {
    id: 3,
    title: "Abstract Waves",
    views: "7.2K",
    gradient: "from-blue-400 to-cyan-500"
  },
  {
    id: 4,
    title: "Forest Morning Mist",
    views: "6.8K",
    gradient: "from-green-400 to-emerald-500"
  }
]

const resolutions = [
  { name: '4K (3840×2160)', count: 5234 },
  { name: '2K (2560×1440)', count: 3456 },
  { name: 'Full HD (1920×1080)', count: 7890 },
  { name: 'Mobile (1080×1920)', count: 2345 },
  { name: 'Ultrawide (3440×1440)', count: 1567 },
]

const recentActivity = [
  {
    type: 'download',
    title: 'Space Station Orbit',
    time: '2 minutes ago',
    icon: Download
  },
  {
    type: 'view',
    title: 'Cherry Blossom Path',
    time: '5 minutes ago',
    icon: Eye
  },
  {
    type: 'download',
    title: 'Northern Lights',
    time: '12 minutes ago',
    icon: Download
  },
  {
    type: 'view',
    title: 'Abstract Geometry',
    time: '18 minutes ago',
    icon: Eye
  }
]

export default function Sidebar() {
  return (
    <div className="space-y-6">
      {/* Categories */}
      <Card className="border-violet-100">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <Palette className="w-5 h-5 mr-2 text-violet-600" />
            Categories
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <Button
                key={category.name}
                variant="ghost"
                className="w-full justify-between p-3 h-auto hover:bg-violet-50"
              >
                <div className="flex items-center">
                  <IconComponent className={`w-4 h-4 mr-3 ${category.color}`} />
                  <span className="font-medium">{category.name}</span>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {category.count.toLocaleString()}
                </Badge>
              </Button>
            )
          })}
          <Button variant="outline" className="w-full mt-3" size="sm">
            View All Categories
          </Button>
        </CardContent>
      </Card>

      {/* Trending Wallpapers */}
      <Card className="border-orange-100">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-orange-600" />
            Trending Now
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {trendingWallpapers.map((wallpaper, index) => (
            <div key={wallpaper.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer group">
              <div className="flex-shrink-0">
                <div className={`w-12 h-12 bg-gradient-to-br ${wallpaper.gradient} rounded-lg`}></div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate group-hover:text-violet-600">
                  {wallpaper.title}
                </p>
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <Eye className="w-3 h-3" />
                  <span>{wallpaper.views} views</span>
                </div>
              </div>
              <div className="flex-shrink-0">
                <Badge variant="outline" className="text-xs">
                  #{index + 1}
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Popular Resolutions */}
      <Card className="border-blue-100">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <Star className="w-5 h-5 mr-2 text-blue-600" />
            Popular Resolutions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {resolutions.map((resolution) => (
            <Button
              key={resolution.name}
              variant="ghost"
              className="w-full justify-between p-3 h-auto hover:bg-blue-50"
            >
              <span className="text-sm font-medium">{resolution.name}</span>
              <Badge variant="secondary" className="text-xs">
                {resolution.count.toLocaleString()}
              </Badge>
            </Button>
          ))}
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="border-green-100">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <Clock className="w-5 h-5 mr-2 text-green-600" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentActivity.map((activity, index) => {
            const IconComponent = activity.icon
            return (
              <div key={index} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50">
                <div className={`p-2 rounded-full ${
                  activity.type === 'download' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  <IconComponent className="w-3 h-3" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {activity.title}
                  </p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            )
          })}
          <Button variant="outline" className="w-full mt-3" size="sm">
            View All Activity
          </Button>
        </CardContent>
      </Card>

      {/* Community Stats */}
      <Card className="border-purple-100 bg-gradient-to-br from-purple-50 to-violet-50">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-violet-600 rounded-full flex items-center justify-center mx-auto">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Join Our Community</h3>
              <p className="text-sm text-gray-600 mt-1">
                Connect with 50K+ wallpaper enthusiasts
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-purple-600">50K+</div>
                <div className="text-xs text-gray-500">Members</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-violet-600">1M+</div>
                <div className="text-xs text-gray-500">Downloads</div>
              </div>
            </div>
            <Button className="w-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700">
              Join Community
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
