"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Store, Users, BarChart3, Clock, Settings, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const navItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Lojas",
    href: "/stores",
    icon: Store,
  },
  {
    title: "Funcionários",
    href: "/employees",
    icon: Users,
  },
  {
    title: "Análise",
    href: "/analytics",
    icon: BarChart3,
  },
  {
    title: "Eventos",
    href: "/events",
    icon: Clock,
  },
]

export function SidebarNav() {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div
      className={cn(
        "flex h-screen flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300",
        isCollapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex h-16 items-center border-b border-sidebar-border px-6">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-white">ID</span>
              <span className="text-2xl font-bold text-primary">A</span>
              <span className="text-2xl font-bold text-white">FD</span>
            </div>
          </div>
        )}
        {isCollapsed && (
          <div className="flex items-center mx-auto">
            <span className="text-xl font-bold text-primary">i</span>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                isActive
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-white",
                isCollapsed && "justify-center",
              )}
              title={isCollapsed ? item.title : undefined}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {!isCollapsed && item.title}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-all hover:bg-sidebar-accent hover:text-white",
            pathname === "/settings" && "bg-primary text-white shadow-lg shadow-primary/20",
            isCollapsed && "justify-center",
          )}
          title={isCollapsed ? "Configurações" : undefined}
        >
          <Settings className="h-5 w-5 flex-shrink-0" />
          {!isCollapsed && "Configurações"}
        </Link>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={cn(
            "mt-2 w-full text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-white",
            isCollapsed && "px-0",
          )}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="mr-2 h-4 w-4" />
              Minimizar
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
