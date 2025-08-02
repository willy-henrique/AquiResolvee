"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Star,
  Calendar,
  DollarSign,
  TrendingUp,
  LogOut,
  User,
  Settings,
  Plus,
  Eye,
  Clock,
  CheckCircle,
} from "lucide-react"
import Image from "next/image"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function PrestadorDashboard() {
  // Static user data for demonstration
  const user = {
    nome: "Prestador Teste",
    tipo_usuario: "prestador",
    aprovado: true, // Set to true for demonstration
  }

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

  const stats = [
    { title: "Serviços Realizados", value: "23", icon: CheckCircle, color: "text-green-600" },
    { title: "Avaliação Média", value: "4.8", icon: Star, color: "text-yellow-600" },
    { title: "Ganhos do Mês", value: "R$ 2.450", icon: DollarSign, color: "text-aqui-blue" },
    { title: "Agendamentos", value: "8", icon: Calendar, color: "text-aqui-orange" },
  ]

  const recentBookings = [
    {
      id: 1,
      client: "Maria Silva",
      service: "Limpeza residencial",
      date: "2024-01-20",
      time: "14:00",
      status: "agendado",
      value: "R$ 120",
    },
    {
      id: 2,
      client: "João Santos",
      service: "Instalação elétrica",
      date: "2024-01-18",
      time: "09:00",
      status: "concluido",
      value: "R$ 200",
    },
    {
      id: 3,
      client: "Ana Costa",
      service: "Manutenção geral",
      date: "2024-01-22",
      time: "16:00",
      status: "agendado",
      value: "R$ 150",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "concluido":
        return <Badge className="bg-green-100 text-green-700">Concluído</Badge>
      case "agendado":
        return <Badge className="bg-aqui-blue/10 text-aqui-blue">Agendado</Badge>
      case "em_andamento":
        return <Badge className="bg-aqui-orange/10 text-aqui-orange">Em andamento</Badge>
      default:
        return <Badge variant="secondary">Pendente</Badge>
    }
  }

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
                  <h1 className="text-xl font-bold text-aqui-blue">Painel do Prestador</h1>
                  <p className="text-sm text-gray-500">Gerencie seus serviços</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {user.aprovado ? (
                <Badge className="bg-green-100 text-green-700">Aprovado</Badge>
              ) : (
                <Badge className="bg-aqui-orange/10 text-aqui-orange">Pendente</Badge>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2">
                    <Avatar>
                      <AvatarFallback className="bg-aqui-orange text-white">
                        {user.nome
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden md:block">{user.nome}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <User className="w-4 h-4 mr-2" />
                    Meu Perfil
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="w-4 h-4 mr-2" />
                    Configurações
                  </DropdownMenuItem>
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
        {/* Welcome Section */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-aqui-blue mb-2">Bem-vindo, {user.nome.split(" ")[0]}! 👋</h2>
          {user.aprovado ? (
            <p className="text-gray-600">Seu perfil está aprovado e você pode receber novos clientes!</p>
          ) : (
            <div className="bg-orange-50 border border-aqui-orange/20 rounded-lg p-4 mt-4">
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-aqui-orange mr-2" />
                <div>
                  <p className="text-aqui-orange font-medium">Aguardando aprovação</p>
                  <p className="text-orange-700 text-sm">
                    Seu perfil está sendo analisado pela nossa equipe. Você será notificado quando for aprovado.
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          {stats.map((stat, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-aqui-orange">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Bookings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-aqui-blue" />
                    Próximos Agendamentos
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-aqui-orange text-aqui-orange hover:bg-aqui-orange hover:text-white bg-transparent"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Ver todos
                  </Button>
                </CardTitle>
                <CardDescription>Seus próximos serviços agendados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-4 bg-aqui-gray rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium">{booking.service}</p>
                        <p className="text-sm text-gray-600">Cliente: {booking.client}</p>
                        <p className="text-sm text-gray-500">
                          {booking.date} às {booking.time}
                        </p>
                      </div>
                      <div className="text-right">
                        {getStatusBadge(booking.status)}
                        <p className="text-sm font-medium text-green-600 mt-1">{booking.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Plus className="w-5 h-5 mr-2 text-green-600" />
                  Ações Rápidas
                </CardTitle>
                <CardDescription>Gerencie seus serviços e perfil</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full bg-aqui-orange hover:bg-aqui-orange-dark text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Novo Serviço
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-aqui-blue text-aqui-blue hover:bg-aqui-blue hover:text-white bg-transparent"
                >
                  <User className="w-4 h-4 mr-2" />
                  Editar Perfil
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-aqui-orange text-aqui-orange hover:bg-aqui-orange hover:text-white bg-transparent"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Gerenciar Agenda
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-gray-300 text-gray-600 hover:bg-gray-50 bg-transparent"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Ver Relatórios
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-green-600 to-green-700 text-white">
              <CardContent className="p-6">
                <div className="text-center">
                  <DollarSign className="w-12 h-12 mx-auto mb-4 text-white" />
                  <h3 className="text-xl font-bold mb-2">Ganhos do Mês</h3>
                  <p className="text-3xl font-bold mb-2">R$ 2.450</p>
                  <p className="text-green-100 text-sm">+15% em relação ao mês anterior</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
