"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { UserPlus, Pencil, Trash2, Shield, User, Clock, CheckCircle2, XCircle, Wifi } from "lucide-react"

type SystemUser = {
  id: number
  username: string
  email: string
  role: "admin" | "manager" | "user"
  createdAt: string
  lastLogin: string
}

type ClockDevice = {
  id: number
  name: string
  store: string
  ip: string
  login: string
  password: string
  status: "connected" | "disconnected" | "testing"
  lastSync: string
}

export default function SettingsPage() {
  // System Users State
  const [users, setUsers] = useState<SystemUser[]>([
    {
      id: 1,
      username: "admin",
      email: "admin@empresa.com",
      role: "admin",
      createdAt: "2024-01-15",
      lastLogin: "2025-01-05 14:30",
    },
    {
      id: 2,
      username: "gerente.matriz",
      email: "gerente@empresa.com",
      role: "manager",
      createdAt: "2024-02-20",
      lastLogin: "2025-01-05 09:15",
    },
  ])

  const [userFormData, setUserFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user" as "admin" | "manager" | "user",
  })

  const [editingUser, setEditingUser] = useState<SystemUser | null>(null)
  const [deletingUser, setDeletingUser] = useState<SystemUser | null>(null)
  const [isUserEditModalOpen, setIsUserEditModalOpen] = useState(false)
  const [isUserDeleteModalOpen, setIsUserDeleteModalOpen] = useState(false)

  // Clock Devices State
  const [devices, setDevices] = useState<ClockDevice[]>([
    {
      id: 1,
      name: "Relógio Castelão Matriz",
      store: "Castelão Matriz",
      ip: "192.168.22.153",
      login: "admin",
      password: "1234",
      status: "connected",
      lastSync: "2 minutos atrás",
    },
    {
      id: 2,
      name: "Relógio Camargos",
      store: "Camargos",
      ip: "192.168.22.154",
      login: "admin",
      password: "1234",
      status: "connected",
      lastSync: "5 minutos atrás",
    },
    {
      id: 3,
      name: "Relógio Jg",
      store: "Jg",
      ip: "192.168.22.155",
      login: "admin",
      password: "1234",
      status: "connected",
      lastSync: "1 minuto atrás",
    },
    {
      id: 4,
      name: "Relógio Maba",
      store: "Maba",
      ip: "192.168.22.156",
      login: "admin",
      password: "1234",
      status: "connected",
      lastSync: "3 minutos atrás",
    },
    {
      id: 5,
      name: "Relógio Emporio Matriz",
      store: "Emporio Matriz",
      ip: "192.168.22.157",
      login: "admin",
      password: "1234",
      status: "connected",
      lastSync: "4 minutos atrás",
    },
    {
      id: 6,
      name: "Relógio Emporio JK",
      store: "Emporio JK",
      ip: "192.168.22.158",
      login: "admin",
      password: "1234",
      status: "connected",
      lastSync: "7 minutos atrás",
    },
    {
      id: 7,
      name: "Relógio Santa Cruz",
      store: "Santa Cruz",
      ip: "192.168.22.159",
      login: "admin",
      password: "1234",
      status: "disconnected",
      lastSync: "2 horas atrás",
    },
  ])

  const [deviceFormData, setDeviceFormData] = useState({
    name: "",
    store: "",
    ip: "",
    login: "admin",
    password: "1234",
  })

  const [editingDevice, setEditingDevice] = useState<ClockDevice | null>(null)
  const [deletingDevice, setDeletingDevice] = useState<ClockDevice | null>(null)
  const [testingDevice, setTestingDevice] = useState<ClockDevice | null>(null)
  const [isDeviceEditModalOpen, setIsDeviceEditModalOpen] = useState(false)
  const [isDeviceDeleteModalOpen, setIsDeviceDeleteModalOpen] = useState(false)
  const [isDeviceTestModalOpen, setIsDeviceTestModalOpen] = useState(false)

  const stores = ["Castelão Matriz", "Camargos", "Jg", "Maba", "Emporio Matriz", "Emporio JK", "Santa Cruz"]

  // User Management Functions
  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!userFormData.username || !userFormData.email || !userFormData.password) {
      alert("Por favor, preencha todos os campos obrigatórios")
      return
    }

    if (userFormData.password !== userFormData.confirmPassword) {
      alert("As senhas não coincidem")
      return
    }

    const newUser: SystemUser = {
      id: users.length + 1,
      username: userFormData.username,
      email: userFormData.email,
      role: userFormData.role,
      createdAt: new Date().toISOString().split("T")[0],
      lastLogin: "Nunca",
    }

    setUsers([...users, newUser])

    setUserFormData({
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "user",
    })

    alert("Usuário cadastrado com sucesso!")
  }

  const handleEditUser = (user: SystemUser) => {
    setEditingUser(user)
    setIsUserEditModalOpen(true)
  }

  const handleSaveUserEdit = () => {
    if (!editingUser) return

    setUsers(users.map((user) => (user.id === editingUser.id ? editingUser : user)))

    setIsUserEditModalOpen(false)
    setEditingUser(null)
    alert("Usuário atualizado com sucesso!")
  }

  const handleDeleteUser = (user: SystemUser) => {
    setDeletingUser(user)
    setIsUserDeleteModalOpen(true)
  }

  const confirmUserDelete = () => {
    if (!deletingUser) return

    setUsers(users.filter((user) => user.id !== deletingUser.id))
    setIsUserDeleteModalOpen(false)
    setDeletingUser(null)
    alert("Usuário excluído com sucesso!")
  }

  // Device Management Functions
  const handleDeviceSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!deviceFormData.name || !deviceFormData.store || !deviceFormData.ip || !deviceFormData.login) {
      alert("Por favor, preencha todos os campos obrigatórios")
      return
    }

    const newDevice: ClockDevice = {
      id: devices.length + 1,
      name: deviceFormData.name,
      store: deviceFormData.store,
      ip: deviceFormData.ip,
      login: deviceFormData.login,
      password: deviceFormData.password,
      status: "disconnected",
      lastSync: "Nunca",
    }

    setDevices([...devices, newDevice])

    setDeviceFormData({
      name: "",
      store: "",
      ip: "",
      login: "admin",
      password: "1234",
    })

    alert("Relógio cadastrado com sucesso!")
  }

  const handleEditDevice = (device: ClockDevice) => {
    setEditingDevice(device)
    setIsDeviceEditModalOpen(true)
  }

  const handleSaveDeviceEdit = () => {
    if (!editingDevice) return

    setDevices(devices.map((device) => (device.id === editingDevice.id ? editingDevice : device)))

    setIsDeviceEditModalOpen(false)
    setEditingDevice(null)
    alert("Relógio atualizado com sucesso!")
  }

  const handleDeleteDevice = (device: ClockDevice) => {
    setDeletingDevice(device)
    setIsDeviceDeleteModalOpen(true)
  }

  const confirmDeviceDelete = () => {
    if (!deletingDevice) return

    setDevices(devices.filter((device) => device.id !== deletingDevice.id))
    setIsDeviceDeleteModalOpen(false)
    setDeletingDevice(null)
    alert("Relógio excluído com sucesso!")
  }

  const handleTestConnection = (device: ClockDevice) => {
    setTestingDevice(device)
    setIsDeviceTestModalOpen(true)

    // Simulate connection test
    setDevices(
      devices.map((d) =>
        d.id === device.id
          ? {
              ...d,
              status: "testing",
            }
          : d,
      ),
    )

    setTimeout(() => {
      const success = Math.random() > 0.3 // 70% success rate
      setDevices(
        devices.map((d) =>
          d.id === device.id
            ? {
                ...d,
                status: success ? "connected" : "disconnected",
                lastSync: success ? "Agora mesmo" : d.lastSync,
              }
            : d,
        ),
      )

      setIsDeviceTestModalOpen(false)
      setTestingDevice(null)

      if (success) {
        alert(`Conexão com ${device.name} estabelecida com sucesso!`)
      } else {
        alert(`Falha ao conectar com ${device.name}. Verifique as configurações.`)
      }
    }, 2000)
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return (
          <Badge className="bg-primary text-primary-foreground">
            <Shield className="mr-1 h-3 w-3" />
            Admin
          </Badge>
        )
      case "manager":
        return (
          <Badge className="bg-blue-600 text-white">
            <User className="mr-1 h-3 w-3" />
            Gerente
          </Badge>
        )
      default:
        return (
          <Badge variant="outline" className="text-muted-foreground">
            <User className="mr-1 h-3 w-3" />
            Usuário
          </Badge>
        )
    }
  }

  return (
    <div className="flex-1 overflow-auto">
      <Header />

      <main className="container mx-auto p-6 lg:p-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Configurações</h1>
          <p className="text-muted-foreground text-lg">
            Gerencie usuários do sistema e configurações dos relógios de ponto
          </p>
        </div>

        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="users">Usuários do Sistema</TabsTrigger>
            <TabsTrigger value="devices">Relógios de Ponto</TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-foreground">Usuários Cadastrados</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="text-foreground">Usuário</TableHead>
                            <TableHead className="text-foreground">Email</TableHead>
                            <TableHead className="text-foreground">Perfil</TableHead>
                            <TableHead className="text-foreground">Último Login</TableHead>
                            <TableHead className="text-foreground">Ações</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {users.map((user) => (
                            <TableRow key={user.id}>
                              <TableCell className="font-medium text-foreground">{user.username}</TableCell>
                              <TableCell className="text-muted-foreground">{user.email}</TableCell>
                              <TableCell>{getRoleBadge(user.role)}</TableCell>
                              <TableCell className="text-muted-foreground">{user.lastLogin}</TableCell>
                              <TableCell>
                                <div className="flex gap-2">
                                  <Button variant="ghost" size="sm" onClick={() => handleEditUser(user)}>
                                    <Pencil className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm" onClick={() => handleDeleteUser(user)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm text-muted-foreground">Total: {users.length} usuário(s)</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-foreground">Cadastrar Usuário</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4" onSubmit={handleUserSubmit}>
                      <div className="space-y-2">
                        <Label htmlFor="username" className="text-foreground">
                          Nome de Usuário *
                        </Label>
                        <Input
                          id="username"
                          placeholder="usuario123"
                          value={userFormData.username}
                          onChange={(e) => setUserFormData({ ...userFormData, username: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-foreground">
                          Email *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="usuario@empresa.com"
                          value={userFormData.email}
                          onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="password" className="text-foreground">
                          Senha *
                        </Label>
                        <Input
                          id="password"
                          type="password"
                          placeholder="••••••••"
                          value={userFormData.password}
                          onChange={(e) => setUserFormData({ ...userFormData, password: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="confirmPassword" className="text-foreground">
                          Confirmar Senha *
                        </Label>
                        <Input
                          id="confirmPassword"
                          type="password"
                          placeholder="••••••••"
                          value={userFormData.confirmPassword}
                          onChange={(e) => setUserFormData({ ...userFormData, confirmPassword: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="role" className="text-foreground">
                          Perfil *
                        </Label>
                        <Select
                          value={userFormData.role}
                          onValueChange={(value: "admin" | "manager" | "user") =>
                            setUserFormData({ ...userFormData, role: value })
                          }
                        >
                          <SelectTrigger id="role">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="user">Usuário</SelectItem>
                            <SelectItem value="manager">Gerente</SelectItem>
                            <SelectItem value="admin">Administrador</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        <UserPlus className="mr-2 h-4 w-4" />
                        Cadastrar Usuário
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Devices Tab */}
          <TabsContent value="devices" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-foreground">Relógios Cadastrados</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="text-foreground">Nome</TableHead>
                            <TableHead className="text-foreground">Loja</TableHead>
                            <TableHead className="text-foreground">IP</TableHead>
                            <TableHead className="text-foreground">Status</TableHead>
                            <TableHead className="text-foreground">Última Sync</TableHead>
                            <TableHead className="text-foreground">Ações</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {devices.map((device) => (
                            <TableRow key={device.id}>
                              <TableCell className="font-medium text-foreground">{device.name}</TableCell>
                              <TableCell className="text-muted-foreground">{device.store}</TableCell>
                              <TableCell className="font-mono text-sm text-muted-foreground">{device.ip}</TableCell>
                              <TableCell>
                                {device.status === "connected" && (
                                  <Badge className="bg-success text-success-foreground">
                                    <CheckCircle2 className="mr-1 h-3 w-3" />
                                    Conectado
                                  </Badge>
                                )}
                                {device.status === "disconnected" && (
                                  <Badge variant="destructive">
                                    <XCircle className="mr-1 h-3 w-3" />
                                    Desconectado
                                  </Badge>
                                )}
                                {device.status === "testing" && (
                                  <Badge variant="outline" className="text-muted-foreground">
                                    <Wifi className="mr-1 h-3 w-3 animate-pulse" />
                                    Testando...
                                  </Badge>
                                )}
                              </TableCell>
                              <TableCell className="text-muted-foreground">{device.lastSync}</TableCell>
                              <TableCell>
                                <div className="flex gap-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleTestConnection(device)}
                                    disabled={device.status === "testing"}
                                  >
                                    <Wifi className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm" onClick={() => handleEditDevice(device)}>
                                    <Pencil className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm" onClick={() => handleDeleteDevice(device)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm text-muted-foreground">Total: {devices.length} relógio(s)</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-foreground">Cadastrar Relógio</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4" onSubmit={handleDeviceSubmit}>
                      <div className="space-y-2">
                        <Label htmlFor="device-name" className="text-foreground">
                          Nome do Relógio *
                        </Label>
                        <Input
                          id="device-name"
                          placeholder="Relógio Loja X"
                          value={deviceFormData.name}
                          onChange={(e) => setDeviceFormData({ ...deviceFormData, name: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="device-store" className="text-foreground">
                          Loja *
                        </Label>
                        <Select
                          value={deviceFormData.store}
                          onValueChange={(value) => setDeviceFormData({ ...deviceFormData, store: value })}
                        >
                          <SelectTrigger id="device-store">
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
                        <Label htmlFor="device-ip" className="text-foreground">
                          Endereço IP *
                        </Label>
                        <Input
                          id="device-ip"
                          placeholder="192.168.22.153"
                          value={deviceFormData.ip}
                          onChange={(e) => setDeviceFormData({ ...deviceFormData, ip: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="device-login" className="text-foreground">
                          Login *
                        </Label>
                        <Input
                          id="device-login"
                          placeholder="admin"
                          value={deviceFormData.login}
                          onChange={(e) => setDeviceFormData({ ...deviceFormData, login: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="device-password" className="text-foreground">
                          Senha *
                        </Label>
                        <Input
                          id="device-password"
                          type="password"
                          placeholder="1234"
                          value={deviceFormData.password}
                          onChange={(e) => setDeviceFormData({ ...deviceFormData, password: e.target.value })}
                          required
                        />
                      </div>

                      <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        <Clock className="mr-2 h-4 w-4" />
                        Cadastrar Relógio
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* User Edit Modal */}
      <Dialog open={isUserEditModalOpen} onOpenChange={setIsUserEditModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Editar Usuário</DialogTitle>
            <DialogDescription>Atualize as informações do usuário</DialogDescription>
          </DialogHeader>
          {editingUser && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-username">Nome de Usuário</Label>
                <Input
                  id="edit-username"
                  value={editingUser.username}
                  onChange={(e) => setEditingUser({ ...editingUser, username: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-email">Email</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={editingUser.email}
                  onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-role">Perfil</Label>
                <Select
                  value={editingUser.role}
                  onValueChange={(value: "admin" | "manager" | "user") =>
                    setEditingUser({ ...editingUser, role: value })
                  }
                >
                  <SelectTrigger id="edit-role">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">Usuário</SelectItem>
                    <SelectItem value="manager">Gerente</SelectItem>
                    <SelectItem value="admin">Administrador</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUserEditModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSaveUserEdit}>Salvar Alterações</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* User Delete Modal */}
      <Dialog open={isUserDeleteModalOpen} onOpenChange={setIsUserDeleteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Exclusão</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja excluir o usuário <strong>{deletingUser?.username}</strong>? Esta ação não pode ser
              desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUserDeleteModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmUserDelete}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Device Edit Modal */}
      <Dialog open={isDeviceEditModalOpen} onOpenChange={setIsDeviceEditModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Editar Relógio</DialogTitle>
            <DialogDescription>Atualize as configurações do relógio de ponto</DialogDescription>
          </DialogHeader>
          {editingDevice && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-device-name">Nome</Label>
                <Input
                  id="edit-device-name"
                  value={editingDevice.name}
                  onChange={(e) => setEditingDevice({ ...editingDevice, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-device-store">Loja</Label>
                <Select
                  value={editingDevice.store}
                  onValueChange={(value) => setEditingDevice({ ...editingDevice, store: value })}
                >
                  <SelectTrigger id="edit-device-store">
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
                <Label htmlFor="edit-device-ip">Endereço IP</Label>
                <Input
                  id="edit-device-ip"
                  value={editingDevice.ip}
                  onChange={(e) => setEditingDevice({ ...editingDevice, ip: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-device-login">Login</Label>
                <Input
                  id="edit-device-login"
                  value={editingDevice.login}
                  onChange={(e) => setEditingDevice({ ...editingDevice, login: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-device-password">Senha</Label>
                <Input
                  id="edit-device-password"
                  type="password"
                  value={editingDevice.password}
                  onChange={(e) => setEditingDevice({ ...editingDevice, password: e.target.value })}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeviceEditModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSaveDeviceEdit}>Salvar Alterações</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Device Delete Modal */}
      <Dialog open={isDeviceDeleteModalOpen} onOpenChange={setIsDeviceDeleteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Exclusão</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja excluir o relógio <strong>{deletingDevice?.name}</strong>? Esta ação não pode ser
              desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeviceDeleteModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDeviceDelete}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Device Test Modal */}
      <Dialog open={isDeviceTestModalOpen} onOpenChange={setIsDeviceTestModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Testando Conexão</DialogTitle>
            <DialogDescription>
              Testando conexão com o relógio <strong>{testingDevice?.name}</strong>...
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center justify-center py-8">
            <Wifi className="h-12 w-12 animate-pulse text-primary" />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
