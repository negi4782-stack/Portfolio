import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Aditya Negi - Portfolio',
  description: 'Full Stack Developer',
  icons: {
    icon: '/AN.png',
    shortcut: '/AN.png',
    apple: '/apple-icon.png' // 180x180 PNG
  }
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
