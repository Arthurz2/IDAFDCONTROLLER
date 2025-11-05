"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, RefreshCw, CheckCircle2, XCircle, Clock } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type Store = {
  id: number
  name: string
  status: "online" | "offline"
  employees: number
  lastSync: string
  todayPunches: number
  address: string
  afdAvailable: boolean
}

export default function StoresPage() {
  const [stores, setStores] = useState<Store[]>([
    {
      id: 1,
      name: "Castelão Matriz",
      status: "online",
      employees: 45,
      lastSync: "2 minutos atrás",
      todayPunches: 178,
      address: "Av. Principal, 1234",
      afdAvailable: true,
    },
    {
      id: 2,
      name: "Camargos",
      status: "online",
      employees: 38,
      lastSync: "5 minutos atrás",
      todayPunches: 152,
      address: "Rua Camargos, 567",
      afdAvailable: true,
    },
    {
      id: 3,
      name: "Jg",
      status: "online",
      employees: 42,
      lastSync: "1 minuto atrás",
      todayPunches: 168,
      address: "Av. JG, 890",
      afdAvailable: true,
    },
    {
      id: 4,
      name: "Maba",
      status: "online",
      employees: 35,
      lastSync: "3 minutos atrás",
      todayPunches: 140,
      address: "Rua Maba, 234",
      afdAvailable: true,
    },
    {
      id: 5,
      name: "Emporio Matriz",
      status: "online",
      employees: 28,
      lastSync: "4 minutos atrás",
      todayPunches: 112,
      address: "Av. Emporio, 456",
      afdAvailable: true,
    },
    {
      id: 6,
      name: "Emporio JK",
      status: "online",
      employees: 32,
      lastSync: "7 minutos atrás",
      todayPunches: 128,
      address: "Rua JK, 789",
      afdAvailable: true,
    },
    {
      id: 7,
      name: "Santa Cruz",
      status: "offline",
      employees: 28,
      lastSync: "2 horas atrás",
      todayPunches: 0,
      address: "Av. Santa Cruz, 321",
      afdAvailable: false,
    },
  ])

  const [downloadingStore, setDownloadingStore] = useState<Store | null>(null)
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false)

  const handleRefresh = () => {
    alert("Atualizando status das lojas...")
    // Simulate refresh
    setStores(
      stores.map((store) => ({
        ...store,
        lastSync: "Agora mesmo",
      })),
    )
  }

  const handleDownloadAFD = (store: Store) => {
    setDownloadingStore(store)
    setIsDownloadModalOpen(true)
  }

  const confirmDownload = () => {
    if (!downloadingStore) return

    alert(`Baixando AFD da loja ${downloadingStore.name}...`)
    // Simulate download
    const blob = new Blob([`AFD data for ${downloadingStore.name}`], { type: "text/plain" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `AFD_${downloadingStore.name.replace(/\s+/g, "_")}_${new Date().toISOString().split("T")[0]}.txt`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)

    setIsDownloadModalOpen(false)
    setDownloadingStore(null)
  }

  const handleDownloadAllAFD = () => {
    alert("Baixando AFD completo de todas as lojas...")
    // Simulate download
    const blob = new Blob(["AFD data for all stores"], { type: "application/zip" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `AFD_Completo_${new Date().toISOString().split("T")[0]}.zip`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  return (
    <div className="flex-1 overflow-auto">
      <Header />

      <main className="container mx-auto p-6 lg:p-8 space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">Relógios Online</h1>
            <p className="text-muted-foreground text-lg">Visualizar relógios online das lojas</p>
          </div>
          <Button onClick={handleRefresh} className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Atualizar Status
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stores.map((store) => (
            <Card
              key={store.id}
              className="group hover:border-primary/50 transition-all duration-200 hover:shadow-lg hover:shadow-primary/5"
            >
              <CardHeader className="border-b border-border/50 pb-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{store.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{store.address}</p>
                  </div>
                  {store.status === "online" ? (
                    <div className="p-2 rounded-lg bg-success/10">
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    </div>
                  ) : (
                    <div className="p-2 rounded-lg bg-destructive/10">
                      <XCircle className="h-5 w-5 text-destructive" />
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent className="pt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge
                    variant={store.status === "online" ? "default" : "destructive"}
                    className={store.status === "online" ? "bg-success/10 text-success border-success/20" : ""}
                  >
                    {store.status === "online" ? "Online" : "Offline"}
                  </Badge>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Funcionários</span>
                  <span className="font-semibold">{store.employees}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Pontos Hoje</span>
                  <span className="font-semibold">{store.todayPunches}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Última Sync</span>
                  <div className="flex items-center gap-1 text-sm">
                    <Clock className="h-3 w-3 text-muted-foreground" />
                    <span className="text-muted-foreground">{store.lastSync}</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full mt-2 hover:bg-primary/10 hover:border-primary/50 hover:text-primary transition-all bg-transparent"
                  disabled={!store.afdAvailable}
                  onClick={() => handleDownloadAFD(store)}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download AFD
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-primary/20 bg-gradient-to-br from-card to-primary/5">
          <CardHeader>
            <CardTitle>Download AFD Completo</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Baixe os arquivos AFD de todas lojas completo compactado
            </p>
          </CardHeader>
          <CardContent>
            <Button onClick={handleDownloadAllAFD} className="gap-2">
              <Download className="h-4 w-4" />
              Download AFD Completo
            </Button>
          </CardContent>
        </Card>
      </main>

      <Dialog open={isDownloadModalOpen} onOpenChange={setIsDownloadModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Download AFD</DialogTitle>
            <DialogDescription>
              Deseja baixar o arquivo AFD da loja <strong>{downloadingStore?.name}</strong>?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDownloadModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={confirmDownload}>
              <Download className="mr-2 h-4 w-4" />
              Baixar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
