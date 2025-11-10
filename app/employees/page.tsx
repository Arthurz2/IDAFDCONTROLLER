"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UserPlus, Shield, User, Pencil, Trash2, Fingerprint, List } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { BiometricCaptureModal } from "@/components/ui/biometric-capture-modal"

type Employee = {
  id: number
  name: string
  pis: string
  matricula: string
  rfid: string
  barras: string
  store: string
  isAdmin: boolean
  digitais: number
  codigo?: string
  senha?: string
}

export default function EmployeesPage() {
  const [selectedStore, setSelectedStore] = useState("all")
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: 1,
      name: "Fabíola Melquíades Melsaco",
      pis: "00018426",
      matricula: "001",
      rfid: "12345678",
      barras: "001BAR",
      store: "Castelão Matriz",
      isAdmin: false,
      digitais: 2,
    },
    {
      id: 2,
      name: "Vicentina de Paula Vilela",
      pis: "00018427",
      matricula: "002",
      rfid: "12345679",
      barras: "002BAR",
      store: "Camargos",
      isAdmin: false,
      digitais: 2,
    },
    {
      id: 3,
      name: "Luciene da Conceição Souza Oliveira",
      pis: "00018428",
      matricula: "003",
      rfid: "12345680",
      barras: "003BAR",
      store: "Jg",
      isAdmin: true,
      digitais: 2,
    },
    {
      id: 4,
      name: "Deusmira Rosa de Lima",
      pis: "00018429",
      matricula: "004",
      rfid: "12345681",
      barras: "004BAR",
      store: "Maba",
      isAdmin: false,
      digitais: 2,
    },
    {
      id: 5,
      name: "Ana Luiza Jaques Chaves de Almeida",
      pis: "00018430",
      matricula: "005",
      rfid: "12345682",
      barras: "005BAR",
      store: "Emporio Matriz",
      isAdmin: false,
      digitais: 2,
    },
  ])

  const [formData, setFormData] = useState({
    name: "",
    pis: "",
    matricula: "",
    barras: "",
    rfid: "",
    codigo: "",
    senha: "",
    store: "",
    isAdmin: false,
  })

  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const [deletingEmployee, setDeletingEmployee] = useState<Employee | null>(null)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [isBiometricModalOpen, setIsBiometricModalOpen] = useState(false)
  const [biometricCaptures, setBiometricCaptures] = useState(0)

  const stores = ["Castelão Matriz", "Camargos", "Jg", "Maba", "Emporio Matriz", "Emporio JK", "Santa Cruz"]

  const filteredEmployees = selectedStore === "all" ? employees : employees.filter((emp) => emp.store === selectedStore)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.pis || !formData.matricula || !formData.store) {
      alert("Por favor, preencha todos os campos obrigatórios")
      return
    }

    const newEmployee: Employee = {
      id: employees.length + 1,
      name: formData.name,
      pis: formData.pis,
      matricula: formData.matricula,
      rfid: formData.rfid,
      barras: formData.barras,
      store: formData.store,
      isAdmin: formData.isAdmin,
      digitais: biometricCaptures,
      codigo: formData.codigo,
      senha: formData.senha,
    }

    setEmployees([...employees, newEmployee])

    // Reset form
    setFormData({
      name: "",
      pis: "",
      matricula: "",
      barras: "",
      rfid: "",
      codigo: "",
      senha: "",
      store: "",
      isAdmin: false,
    })

    setBiometricCaptures(0)
    alert("Funcionário cadastrado com sucesso!")
  }

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee)
    setIsEditModalOpen(true)
  }

  const handleSaveEdit = () => {
    if (!editingEmployee) return

    setEmployees(employees.map((emp) => (emp.id === editingEmployee.id ? editingEmployee : emp)))

    setIsEditModalOpen(false)
    setEditingEmployee(null)
    alert("Funcionário atualizado com sucesso!")
  }

  const handleDelete = (employee: Employee) => {
    setDeletingEmployee(employee)
    setIsDeleteModalOpen(true)
  }

  const confirmDelete = () => {
    if (!deletingEmployee) return

    setEmployees(employees.filter((emp) => emp.id !== deletingEmployee.id))
    setIsDeleteModalOpen(false)
    setDeletingEmployee(null)
    alert("Funcionário excluído com sucesso!")
  }

  const handleOpenBiometric = () => {
    setBiometricCaptures(0)
    setIsBiometricModalOpen(true)
  }

  const handleBiometricComplete = (captures: number) => {
    setBiometricCaptures(captures)
    setIsBiometricModalOpen(false)
    alert(`${captures} biometrias cadastradas com sucesso!`)
  }

  return (
    <div className="flex-1 overflow-auto">
      <Header />

      <main className="container mx-auto p-6 lg:p-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Funcionários Cadastrados</h1>
          <p className="text-muted-foreground text-lg">Aqui você encontra funcionários cadastrados por loja</p>
        </div>

        <Tabs defaultValue="list" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="list" className="flex items-center gap-2">
              <List className="h-4 w-4" />
              Visualizar Funcionários
            </TabsTrigger>
            <TabsTrigger value="register" className="flex items-center gap-2">
              <UserPlus className="h-4 w-4" />
              Cadastrar Funcionário
            </TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="mt-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">Lista de Funcionários</CardTitle>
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
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-foreground">Nome</TableHead>
                        <TableHead className="text-foreground">PIS</TableHead>
                        <TableHead className="text-foreground">Matrícula</TableHead>
                        <TableHead className="text-foreground">Nº Digitais</TableHead>
                        <TableHead className="text-foreground">RFID</TableHead>
                        <TableHead className="text-foreground">Loja</TableHead>
                        <TableHead className="text-foreground">Admin</TableHead>
                        <TableHead className="text-foreground">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredEmployees.map((employee) => (
                        <TableRow key={employee.id}>
                          <TableCell className="font-medium text-foreground">{employee.name}</TableCell>
                          <TableCell className="text-muted-foreground">{employee.pis}</TableCell>
                          <TableCell className="text-muted-foreground">{employee.matricula}</TableCell>
                          <TableCell className="text-muted-foreground">{employee.digitais}</TableCell>
                          <TableCell className="text-muted-foreground">{employee.rfid}</TableCell>
                          <TableCell className="text-muted-foreground">{employee.store}</TableCell>
                          <TableCell>
                            {employee.isAdmin ? (
                              <Badge className="bg-primary text-primary-foreground">
                                <Shield className="mr-1 h-3 w-3" />
                                Admin
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="text-muted-foreground">
                                <User className="mr-1 h-3 w-3" />
                                Usuário
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button variant="ghost" size="sm" onClick={() => handleEdit(employee)}>
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => handleDelete(employee)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Mostrando {filteredEmployees.length} funcionário(s)</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="register" className="mt-6">
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-xl">Cadastrar Funcionário</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Adicione um novo funcionário ao sistema</p>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="store" className="text-foreground">
                        Loja *
                      </Label>
                      <Select
                        value={formData.store}
                        onValueChange={(value) => setFormData({ ...formData, store: value })}
                      >
                        <SelectTrigger id="store">
                          <SelectValue placeholder="Selecione a loja" />
                        </SelectTrigger>
                        <SelectContent>
                          {stores.map((store) => (
                            <SelectItem key={store} value={store}>
                              {store}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground">
                        Nome *
                      </Label>
                      <Input
                        id="name"
                        placeholder="Nome completo"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pis" className="text-foreground">
                        PIS *
                      </Label>
                      <Input
                        id="pis"
                        placeholder="PIS"
                        value={formData.pis}
                        onChange={(e) => setFormData({ ...formData, pis: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="matricula" className="text-foreground">
                        Matrícula *
                      </Label>
                      <Input
                        id="matricula"
                        placeholder="Matrícula"
                        value={formData.matricula}
                        onChange={(e) => setFormData({ ...formData, matricula: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="barras" className="text-foreground">
                        Barras
                      </Label>
                      <Input
                        id="barras"
                        placeholder="Código de barras"
                        value={formData.barras}
                        onChange={(e) => setFormData({ ...formData, barras: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="rfid" className="text-foreground">
                        RFID
                      </Label>
                      <Input
                        id="rfid"
                        placeholder="RFID"
                        value={formData.rfid}
                        onChange={(e) => setFormData({ ...formData, rfid: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="codigo" className="text-foreground">
                        Código
                      </Label>
                      <Input
                        id="codigo"
                        placeholder="Código"
                        value={formData.codigo}
                        onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="senha" className="text-foreground">
                        Senha
                      </Label>
                      <Input
                        id="senha"
                        type="password"
                        placeholder="Senha"
                        value={formData.senha}
                        onChange={(e) => setFormData({ ...formData, senha: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="admin" className="text-foreground">
                        Admin
                      </Label>
                      <Select
                        value={formData.isAdmin ? "yes" : "no"}
                        onValueChange={(value) => setFormData({ ...formData, isAdmin: value === "yes" })}
                      >
                        <SelectTrigger id="admin">
                          <SelectValue placeholder="Não" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="no">Não</SelectItem>
                          <SelectItem value="yes">Sim</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-foreground">Biometria</Label>
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full bg-transparent"
                        onClick={handleOpenBiometric}
                      >
                        <Fingerprint className="mr-2 h-4 w-4" />
                        {biometricCaptures > 0 ? `${biometricCaptures} Digitais Cadastradas` : "Cadastrar Biometria"}
                      </Button>
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    <UserPlus className="mr-2 h-4 w-4" />
                    Cadastrar
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Editar Funcionário</DialogTitle>
            <DialogDescription>Atualize as informações do funcionário</DialogDescription>
          </DialogHeader>
          {editingEmployee && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Nome</Label>
                <Input
                  id="edit-name"
                  value={editingEmployee.name}
                  onChange={(e) => setEditingEmployee({ ...editingEmployee, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-pis">PIS</Label>
                <Input
                  id="edit-pis"
                  value={editingEmployee.pis}
                  onChange={(e) => setEditingEmployee({ ...editingEmployee, pis: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-matricula">Matrícula</Label>
                <Input
                  id="edit-matricula"
                  value={editingEmployee.matricula}
                  onChange={(e) => setEditingEmployee({ ...editingEmployee, matricula: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-rfid">RFID</Label>
                <Input
                  id="edit-rfid"
                  value={editingEmployee.rfid}
                  onChange={(e) => setEditingEmployee({ ...editingEmployee, rfid: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-store">Loja</Label>
                <Select
                  value={editingEmployee.store}
                  onValueChange={(value) => setEditingEmployee({ ...editingEmployee, store: value })}
                >
                  <SelectTrigger id="edit-store">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {stores.map((store) => (
                      <SelectItem key={store} value={store}>
                        {store}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-admin">Admin</Label>
                <Select
                  value={editingEmployee.isAdmin ? "yes" : "no"}
                  onValueChange={(value) => setEditingEmployee({ ...editingEmployee, isAdmin: value === "yes" })}
                >
                  <SelectTrigger id="edit-admin">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="no">Não</SelectItem>
                    <SelectItem value="yes">Sim</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSaveEdit}>Salvar Alterações</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Exclusão</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja excluir o funcionário <strong>{deletingEmployee?.name}</strong>? Esta ação não pode
              ser desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <BiometricCaptureModal
        open={isBiometricModalOpen}
        onOpenChange={setIsBiometricModalOpen}
        onComplete={handleBiometricComplete}
      />
    </div>
  )
}
