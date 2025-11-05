import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SidebarNav } from "@/components/sidebar-nav"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Sistema de Ponto Eletrônico",
  description: "Sistema moderno de controle de ponto",
  generator: "Arthur Eduardo",
    icons: {
    icon: "/logoIdController.ico", 
    shortcut: "/logoIdController.ico",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans antialiased`}>
        <div className="flex h-screen bg-background transition-theme">
          <SidebarNav />
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  )
}
