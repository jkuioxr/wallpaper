import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Wallpaper - Beautiful HD Wallpapers",
  description: "Discover and download stunning HD wallpapers for your desktop, mobile, and tablet. Free high-quality images in all resolutions.",
  keywords: "wallpapers, HD wallpapers, desktop wallpapers, mobile wallpapers, free wallpapers",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
