"use client"

import { AvatarImage } from "@/components/ui/avatar"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  Wrench,
  Calendar,
  Settings,
  TrendingUp,
  Star,
  CheckCircle,
  Clock,
  UserCheck,
  UserX,
  LogOut,
} from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button" // Keep Button for general use
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu" // Keep Dropdown for general use

export default function AdminDashboard() {
  // Simplified static data for demonstration
  const stats = {
    total_users: 1250,
    total_clients: 800,
    total_providers: 450,
    pending_providers: 15,
    total_services: 320,
    total_bookings: 1800,
    avg_rating: 4.7,
  }

  const pendingProviders = [
    { id: "1", nome: "João da Silva", email: "joao.silva@example.com", data_cadastro: "2024-01-10T10:00:00Z" },
    { id: "2", nome: "Ana Souza", email: "ana.souza@example.com", data_cadastro: "2024-01-12T11:30:00Z" },
  ]

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3 },
  }

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const statsCards = [
    {
      title: "Total de Usuários",
      value: stats.total_users,
      change: "+12%",
      icon: Users,
      color: "text-aqui-blue",
    },
    {
      title: "Prestadores Ativos",
      value: stats.total_providers,
      change: "+8%",
      icon: Wrench,
      color: "text-green-600",
    },
    {
      title: "Serviços Realizados",
      value: stats.total_bookings,
      change: "+23%",
      icon: CheckCircle,
      color: "text-aqui-orange",
    },
    { title: "Avaliação Média", value: stats.avg_rating, change: "+0.2", icon: Star, color: "text-yellow-600" },
  ]

  return (
    <div className="min-h-screen bg-aqui-gray">
      {/* Header */}
      <motion.header
        className="bg-white shadow-sm border-b"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Image
                  src="/images/logo-aquiresolve.png"
                  alt="AquiResolve"
                  width={120}
                  height={30}
                  className="h-8 w-auto"
                />
                <div className="ml-4">
                  <h1 className="text-xl font-bold text-aqui-blue">Painel Administrativo</h1>
                  <p className="text-sm text-gray-500">AquiResolve</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-aqui-orange text-white">Admin</Badge>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg?height=32&width=32" />
                      <AvatarFallback className="bg-aqui-orange text-white">AD</AvatarFallback>
                    </Avatar>
                    <span className="hidden md:block">Admin User</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          {statsCards.map((stat, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-aqui-orange">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-sm text-green-600 flex items-center mt-1">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        {stat.change}
                      </p>
                    </div>
                    <div className={`p-3 rounded-full bg-aqui-orange/10 ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white">
              <TabsTrigger
                value="overview"
                className="data-[state=active]:bg-aqui-orange data-[state=active]:text-white"
              >
                Visão Geral
              </TabsTrigger>
              <TabsTrigger
                value="providers"
                className="data-[state=active]:bg-aqui-orange data-[state=active]:text-white"
              >
                Prestadores
              </TabsTrigger>
              <TabsTrigger
                value="bookings"
                className="data-[state=active]:bg-aqui-orange data-[state=active]:text-white"
              >
                Agendamentos
              </TabsTrigger>
              <TabsTrigger
                value="categories"
                className="data-[state=active]:bg-aqui-orange data-[state=active]:text-white"
              >
                Categorias
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Pending Approvals */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Clock className="w-5 h-5 mr-2 text-aqui-orange" />
                      Prestadores Pendentes ({pendingProviders.length})
                    </CardTitle>
                    <CardDescription>Prestadores aguardando aprovação</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {pendingProviders.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">
                          <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-500" />
                          <p>Nenhum prestador pendente</p>
                        </div>
                      ) : (
                        pendingProviders.map((provider) => (
                          <div
                            key={provider.id}
                            className="flex items-center justify-between p-3 bg-aqui-gray rounded-lg"
                          >
                            <div className="flex items-center space-x-3">
                              <Avatar>
                                <AvatarFallback className="bg-aqui-orange text-white">
                                  {provider.nome
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")
                                    .toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium">{provider.nome}</p>
                                <p className="text-sm text-gray-500">{provider.email}</p>
                                <p className="text-xs text-gray-400">
                                  {new Date(provider.data_cadastro).toLocaleDateString("pt-BR")}
                                </p>
                              </div>
                            </div>
                            <div className="flex space-x-2">
                              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                <UserCheck className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-red-600 border-red-600 hover:bg-red-50 bg-transparent"
                              >
                                <UserX className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2 text-aqui-blue" />
                      Estatísticas Rápidas
                    </CardTitle>
                    <CardDescription>Resumo da plataforma</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                        <div>
                          <p className="font-medium text-aqui-blue">Clientes</p>
                          <p className="text-sm text-blue-600">Usuários que contratam</p>
                        </div>
                        <div className="text-2xl font-bold text-aqui-blue">{stats.total_clients}</div>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                        <div>
                          <p className="font-medium text-green-900">Prestadores</p>
                          <p className="text-sm text-green-600">Profissionais ativos</p>
                        </div>
                        <div className="text-2xl font-bold text-green-600">{stats.total_providers}</div>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                        <div>
                          <p className="font-medium text-yellow-900">Pendentes</p>
                          <p className="text-sm text-yellow-600">Aguardando aprovação</p>
                        </div>
                        <div className="text-2xl font-bold text-yellow-600">{stats.pending_providers}</div>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                        <div>
                          <p className="font-medium text-aqui-orange">Serviços</p>
                          <p className="text-sm text-orange-600">Total realizados</p>
                        </div>
                        <div className="text-2xl font-bold text-aqui-orange">{stats.total_services}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="providers" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Gerenciar Prestadores</CardTitle>
                  <CardDescription>Lista completa de prestadores de serviços</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-gray-500">
                    <Users className="w-12 h-12 mx-auto mb-4 text-aqui-orange" />
                    <p>Funcionalidade em desenvolvimento</p>
                    <p className="text-sm">Em breve você poderá gerenciar todos os prestadores</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="bookings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Agendamentos</CardTitle>
                  <CardDescription>Todos os agendamentos da plataforma</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-gray-500">
                    <Calendar className="w-12 h-12 mx-auto mb-4 text-aqui-orange" />
                    <p>Funcionalidade em desenvolvimento</p>
                    <p className="text-sm">Em breve você poderá visualizar todos os agendamentos</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="categories" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Categorias de Serviços</CardTitle>
                  <CardDescription>Gerenciar categorias disponíveis na plataforma</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      "Limpeza",
                      "Elétrica",
                      "Encanamento",
                      "Jardinagem",
                      "Pintura",
                      "Marcenaria",
                      "Informática",
                      "Beleza",
                    ].map((category) => (
                      <div
                        key={category}
                        className="p-4 border rounded-lg flex items-center justify-between hover:bg-aqui-gray hover:border-aqui-orange transition-colors"
                      >
                        <span className="font-medium">{category}</span>
                        <Button variant="ghost" size="sm" className="text-aqui-orange hover:bg-aqui-orange/10">
                          <Settings className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}
