"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, TrendingUp, Users, Store } from "lucide-react"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

export default function AnalyticsPage() {
  const [viewType, setViewType] = useState("day")
  const [selectedStore, setSelectedStore] = useState("all")

  const dailyData = [
    { time: "06:00", pontos: 12 },
    { time: "07:00", pontos: 45 },
    { time: "08:00", pontos: 89 },
    { time: "09:00", pontos: 34 },
    { time: "10:00", pontos: 23 },
    { time: "11:00", pontos: 56 },
    { time: "12:00", pontos: 98 },
    { time: "13:00", pontos: 87 },
    { time: "14:00", pontos: 45 },
    { time: "15:00", pontos: 67 },
    { time: "16:00", pontos: 78 },
    { time: "17:00", pontos: 92 },
    { time: "18:00", pontos: 54 },
  ]

  const weeklyData = [
    { day: "Seg", pontos: 1234 },
    { day: "Ter", pontos: 1189 },
    { day: "Qua", pontos: 1298 },
    { day: "Qui", pontos: 1156 },
    { day: "Sex", pontos: 1267 },
    { day: "Sáb", pontos: 892 },
    { day: "Dom", pontos: 456 },
  ]

  const storeData = [
    { store: "Castelão Matriz", pontos: 178, funcionarios: 45 },
    { store: "Camargos", pontos: 152, funcionarios: 38 },
    { store: "Jg", pontos: 168, funcionarios: 42 },
    { store: "Maba", pontos: 140, funcionarios: 35 },
    { store: "Emporio Matriz", pontos: 112, funcionarios: 28 },
    { store: "Emporio JK", pontos: 128, funcionarios: 32 },
  ]

  const topEmployees = [
    { name: "Fabíola Melquíades", pontos: 28, store: "Castelão Matriz" },
    { name: "Vicentina de Paula", pontos: 26, store: "Camargos" },
    { name: "Luciene da Conceição", pontos: 24, store: "Jg" },
    { name: "Deusmira Rosa", pontos: 24, store: "Maba" },
    { name: "Ana Luiza Jaques", pontos: 22, store: "Emporio Matriz" },
  ]

  const stores = ["Castelão Matriz", "Camargos", "Jg", "Maba", "Emporio Matriz", "Emporio JK", "Santa Cruz"]

  return (
    <div className="flex-1 overflow-auto">
      <Header />

      <main className="container mx-auto p-6 lg:p-8 space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">Análise de Pontos</h1>
            <p className="text-muted-foreground text-lg">Acompanhamento detalhado do fluxo de pontos</p>
          </div>
          <div className="flex items-center gap-2">
            <Select value={selectedStore} onValueChange={setSelectedStore}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filtrar por loja" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as Lojas</SelectItem>
                {stores.map((store) => (
                  <SelectItem key={store} value={store}>
                    {store}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Calendar className="h-4 w-4" />
              Selecionar Período
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Hoje</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">1,234</div>
              <p className="text-xs text-success">+8.2% vs ontem</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Média por Hora</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">94.9</div>
              <p className="text-xs text-success">+3.1% vs ontem</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Funcionários Ativos</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">234/248</div>
              <p className="text-xs text-muted-foreground">94.4% presença</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Lojas Online</CardTitle>
              <Store className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">6/7</div>
              <p className="text-xs text-warning">1 loja offline</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="timeline" className="mt-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
            <TabsTrigger value="timeline">Linha do Tempo</TabsTrigger>
            <TabsTrigger value="stores">Por Loja</TabsTrigger>
            <TabsTrigger value="employees">Por Funcionário</TabsTrigger>
          </TabsList>

          <TabsContent value="timeline" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-foreground">Fluxo de Pontos</CardTitle>
                  <Select value={viewType} onValueChange={setViewType}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="day">Hoje</SelectItem>
                      <SelectItem value="week">Semana</SelectItem>
                      <SelectItem value="month">Mês</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={viewType === "day" ? dailyData : weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.02 264)" />
                    <XAxis dataKey={viewType === "day" ? "time" : "day"} stroke="oklch(0.65 0.02 264)" />
                    <YAxis stroke="oklch(0.65 0.02 264)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "oklch(0.15 0.01 264)",
                        border: "1px solid oklch(0.25 0.02 264)",
                        borderRadius: "8px",
                        color: "oklch(0.98 0.01 264)",
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="pontos"
                      stroke="oklch(0.65 0.24 264)"
                      strokeWidth={2}
                      name="Marcações de Ponto"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Horários de Pico</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">12:00 - 13:00</span>
                      <span className="font-semibold text-foreground">98 pontos</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">17:00 - 18:00</span>
                      <span className="font-semibold text-foreground">92 pontos</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">08:00 - 09:00</span>
                      <span className="font-semibold text-foreground">89 pontos</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Comparativo Semanal</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Esta Semana</span>
                      <span className="font-semibold text-foreground">8,492 pontos</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Semana Passada</span>
                      <span className="font-semibold text-muted-foreground">7,856 pontos</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-success">Crescimento</span>
                      <span className="font-semibold text-success">+8.1%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="stores" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Pontos por Loja</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={storeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.02 264)" />
                    <XAxis dataKey="store" stroke="oklch(0.65 0.02 264)" angle={-45} textAnchor="end" height={100} />
                    <YAxis stroke="oklch(0.65 0.02 264)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "oklch(0.15 0.01 264)",
                        border: "1px solid oklch(0.25 0.02 264)",
                        borderRadius: "8px",
                        color: "oklch(0.98 0.01 264)",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="pontos" fill="oklch(0.65 0.24 264)" name="Pontos Hoje" />
                    <Bar dataKey="funcionarios" fill="oklch(0.55 0.20 184)" name="Funcionários" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Detalhes por Loja</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {storeData.map((store) => (
                    <div
                      key={store.store}
                      className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
                    >
                      <div>
                        <p className="font-medium text-foreground">{store.store}</p>
                        <p className="text-sm text-muted-foreground">{store.funcionarios} funcionários</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-foreground">{store.pontos}</p>
                        <p className="text-sm text-muted-foreground">pontos hoje</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="employees" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Top Funcionários - Mais Pontos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topEmployees.map((employee, index) => (
                    <div
                      key={employee.name}
                      className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{employee.name}</p>
                          <p className="text-sm text-muted-foreground">{employee.store}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-foreground">{employee.pontos}</p>
                        <p className="text-sm text-muted-foreground">pontos</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Estatísticas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Média de Pontos/Funcionário</span>
                      <span className="font-semibold text-foreground">5.3</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Funcionários com 4+ Pontos</span>
                      <span className="font-semibold text-foreground">198</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Sem Marcações Hoje</span>
                      <span className="font-semibold text-warning">14</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Alertas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="rounded-lg border border-warning/50 bg-warning/10 p-3">
                      <p className="text-sm font-medium text-warning">14 funcionários sem marcação</p>
                      <p className="text-xs text-muted-foreground">Verificar ausências</p>
                    </div>
                    <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3">
                      <p className="text-sm font-medium text-destructive">3 marcações duplicadas</p>
                      <p className="text-xs text-muted-foreground">Requer atenção</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
