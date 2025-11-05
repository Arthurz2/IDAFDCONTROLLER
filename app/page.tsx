import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Store, Clock, TrendingUp, Activity, ArrowUpRight, Download } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const stats = [
    {
      title: "Total de Funcionários",
      value: "248",
      change: "+12 este mês",
      trend: "up",
      icon: Users,
      href: "/employees",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Lojas Ativas",
      value: "6/7",
      change: "1 offline",
      trend: "warning",
      icon: Store,
      href: "/stores",
      color: "text-foreground",
      bgColor: "bg-muted",
    },
    {
      title: "Pontos Hoje",
      value: "1,234",
      change: "+8% vs ontem",
      trend: "up",
      icon: Clock,
      href: "/events",
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Horas Extras",
      value: "342h",
      change: "+2.1% este mês",
      trend: "up",
      icon: TrendingUp,
      href: "/analytics",
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
  ]

  const stores = [
    { name: "Castelão Matriz", status: "online", punches: 178, employees: 42 },
    { name: "Camargos", status: "online", punches: 152, employees: 38 },
    { name: "Jg", status: "online", punches: 168, employees: 40 },
    { name: "Maba", status: "online", punches: 140, employees: 35 },
    { name: "Emporio Matriz", status: "online", punches: 112, employees: 28 },
    { name: "Emporio JK", status: "online", punches: 128, employees: 32 },
    { name: "Santa Cruz", status: "offline", punches: 0, employees: 33 },
  ]

  return (
    <div className="flex-1 overflow-auto bg-background transition-theme">
      <Header />

      <main className="container mx-auto p-8 space-y-8 max-w-7xl">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Visão geral do sistema de ponto eletrônico</p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Link key={stat.title} href={stat.href}>
                <Card className="group hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer border bg-card rounded-2xl">
                  <CardHeader className="flex flex-row items-center justify-between pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    <div className={`p-2.5 rounded-xl ${stat.bgColor} group-hover:scale-110 transition-transform`}>
                      <Icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-1">
                    <div className="text-3xl font-bold">{stat.value}</div>
                    <p
                      className={`text-xs flex items-center gap-1 ${
                        stat.trend === "up"
                          ? "text-success"
                          : stat.trend === "warning"
                            ? "text-warning"
                            : "text-muted-foreground"
                      }`}
                    >
                      {stat.trend === "up" && <ArrowUpRight className="h-3 w-3" />}
                      {stat.change}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>

        {/* Store Status */}
        <Card className="border bg-card rounded-2xl shadow-sm">
          <CardHeader className="border-b pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-semibold">Status das Lojas</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Monitoramento em tempo real dos relógios de ponto</p>
              </div>
              <Badge variant="outline" className="bg-success/10 text-success border-success/20 gap-1.5 px-3 py-1">
                <Activity className="h-3.5 w-3.5" />
                <span className="font-medium">6 Online</span>
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {stores.map((store) => (
                <div
                  key={store.name}
                  className="group flex items-center justify-between p-4 rounded-xl border bg-muted/30 hover:bg-card hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-2.5 w-2.5 rounded-full ${
                        store.status === "online"
                          ? "bg-success shadow-lg shadow-success/50 animate-pulse"
                          : "bg-muted-foreground"
                      }`}
                    />
                    <div>
                      <p className="font-medium">{store.name}</p>
                      <p className="text-xs text-muted-foreground">{store.employees} funcionários</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold">{store.punches}</p>
                    <p className="text-xs text-muted-foreground">pontos hoje</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t">
              <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 rounded-xl">
                <Download className="mr-2 h-4 w-4" />
                Download AFD Completo
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
