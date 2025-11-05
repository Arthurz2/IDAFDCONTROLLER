"use client"

import { Bell, Search, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "@/components/theme-toggle"

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border bg-card px-8 shadow-sm transition-theme">
      <div className="flex flex-1 items-center gap-4 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar funcionários, lojas..."
            className="pl-10 bg-muted/50 border-border focus-visible:border-primary focus-visible:ring-primary/20 transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle />

        <Button variant="ghost" size="icon" className="relative hover:bg-muted transition-colors rounded-lg">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary shadow-lg shadow-primary/50" />
        </Button>

        <Button variant="ghost" size="icon" className="hover:bg-muted transition-colors rounded-lg">
          <User className="h-5 w-5" />
        </Button>
      </div>
    </header>
  )
}
