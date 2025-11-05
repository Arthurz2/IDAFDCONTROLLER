"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calendar, Download, Filter, Search } from "lucide-react"

export default function EventsPage() {
  const [selectedDate, setSelectedDate] = useState("2025-10-31")
  const [selectedStore, setSelectedStore] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const events = [
    {
      id: 1,
      nsr: "00018426",
      time: "07:26",
      name: "Fabíola Melquíades Melsaco",
      event: "Marcação de Ponto",
      store: "Castelão Matriz",
      type: "entrada",
    },
    {
      id: 2,
      nsr: "00018427",
      time: "07:26",
      name: "Vicentina de Paula Vilela",
      event: "Marcação de Ponto",
      store: "Camargos",
      type: "entrada",
    },
    {
      id: 3,
      nsr: "00018428",
      time: "07:26",
      name: "Luciene da Conceição Souza Oliveira",
      event: "Marcação de Ponto",
      store: "Jg",
      type: "entrada",
    },
    {
      id: 4,
      nsr: "00018429",
      time: "07:27",
      name: "Deusmira Rosa de Lima",
      event: "Marcação de Ponto",
      store: "Maba",
      type: "entrada",
    },
    {
      id: 5,
      nsr: "00018430",
      time: "07:29",
      name: "Ana Luiza Jaques Chaves de Almeida",
      event: "Marcação de Ponto",
      store: "Emporio Matriz",
      type: "entrada",
    },
    {
      id: 6,
      nsr: "00018431",
      time: "07:35",
      name: "Milena dos Santos Souza",
      event: "Marcação de Ponto",
      store: "Emporio JK",
      type: "entrada",
    },
    {
      id: 7,
      nsr: "00018432",
      time: "07:39",
      name: "Isabel Bruno Moreira",
      event: "Marcação de Ponto",
      store: "Castelão Matriz",
      type: "entrada",
    },
    {
      id: 8,
      nsr: "00018433",
      time: "07:56",
      name: "Elson de Jesus Candido",
      event: "Marcação de Ponto",
      store: "Camargos",
      type: "entrada",
    },
    {
      id: 9,
      nsr: "00018434",
      time: "08:01",
      name: "Hildson Goncalves Duarte",
      event: "Marcação de Ponto",
      store: "Jg",
      type: "entrada",
    },
    {
      id: 10,
      nsr: "00018434",
      time: "08:01",
      name: "Hildson Goncalves Duarte",
      event: "Marcação de Ponto",
      store: "Jg",
      type: "entrada",
    },
    {
      id: 11,
      nsr: "00018436",
      time: "08:06",
      name: "Alan Peixoto Lopes",
      event: "Marcação de Ponto",
      store: "Maba",
      type: "entrada",
    },
    {
      id: 12,
      nsr: "00018437",
      time: "08:10",
      name: "Geraldo Falconi",
      event: "Marcação de Ponto",
      store: "Emporio Matriz",
      type: "entrada",
    },
    {
      id: 13,
      nsr: "00018438",
      time: "08:24",
      name: "Enne Andriele Souza",
      event: "Marcação de Ponto",
      store: "Emporio JK",
      type: "entrada",
    },
    {
      id: 14,
      nsr: "00018439",
      time: "08:55",
      name: "Elaine Maria Evaristo",
      event: "Marcação de Ponto",
      store: "Castelão Matriz",
      type: "entrada",
    },
  ]

  const stores = ["Castelão Matriz", "Camargos", "Jg", "Maba", "Emporio Matriz", "Emporio JK", "Santa Cruz"]

  const filteredEvents = events.filter((event) => {
    const matchesStore = selectedStore === "all" || event.store === selectedStore
    const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) || event.nsr.includes(searchTerm)
    return matchesStore && matchesSearch
  })

  return (
    <div className="flex-1 overflow-auto">
      <Header />

      <main className="container mx-auto p-6 lg:p-8 space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">Eventos de Ponto</h1>
            <p className="text-muted-foreground text-lg">Visualize todas as marcações de ponto em tempo real</p>
          </div>
          <Button className="gap-2">
            <Download className="h-4 w-4" />
            Exportar Relatório
          </Button>
        </div>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-1 items-center gap-2">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por nome ou NSR..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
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

                <Button variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  {selectedDate}
                </Button>

                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-foreground">Eventos para a data {selectedDate}</CardTitle>
              <Badge className="bg-success text-success-foreground">{filteredEvents.length} eventos</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-foreground">Item</TableHead>
                    <TableHead className="text-foreground">NSR</TableHead>
                    <TableHead className="text-foreground">Hora</TableHead>
                    <TableHead className="text-foreground">Nome</TableHead>
                    <TableHead className="text-foreground">Loja</TableHead>
                    <TableHead className="text-foreground">Evento</TableHead>
                    <TableHead className="text-foreground">Tipo</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEvents.map((event, index) => (
                    <TableRow key={event.id}>
                      <TableCell className="font-medium text-foreground">{index + 1}</TableCell>
                      <TableCell className="text-muted-foreground">{event.nsr}</TableCell>
                      <TableCell className="font-mono text-foreground">{event.time}</TableCell>
                      <TableCell className="text-foreground">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                            <span className="text-xs font-medium text-primary">
                              {event.name
                                .split(" ")
                                .map((n) => n[0])
                                .slice(0, 2)
                                .join("")}
                            </span>
                          </div>
                          {event.name}
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{event.store}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-accent">
                          {event.event}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            event.type === "entrada"
                              ? "bg-success text-success-foreground"
                              : "bg-warning text-warning-foreground"
                          }
                        >
                          {event.type}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Mostrando {filteredEvents.length} de {events.length} eventos
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Anterior
                </Button>
                <Button variant="outline" size="sm">
                  1
                </Button>
                <Button variant="outline" size="sm">
                  2
                </Button>
                <Button variant="outline" size="sm">
                  3
                </Button>
                <Button variant="outline" size="sm">
                  Próximo
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-muted-foreground">Total de Eventos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">{events.length}</p>
              <p className="text-sm text-muted-foreground">marcações registradas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-muted-foreground">Primeira Marcação</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">07:26</p>
              <p className="text-sm text-muted-foreground">horário de início</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-muted-foreground">Última Marcação</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">08:55</p>
              <p className="text-sm text-muted-foreground">horário mais recente</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
