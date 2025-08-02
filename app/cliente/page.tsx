"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Wrench,
  Search,
  Star,
  MapPin,
  Clock,
  LogOut,
  User,
  Calendar,
  Heart,
  Sparkles,
  Zap,
  TreePine,
  Paintbrush,
  Hammer,
} from "lucide-react"
import Image from "next/image"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function ClienteDashboard() {
  // Static user data for demonstration
  const user = {
    nome: "Cliente Teste",
    tipo_usuario: "cliente",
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

  const categories = [
    { name: "Limpeza", icon: Sparkles, count: 45, color: "bg-blue-100 text-blue-600" },
    { name: "Elétrica", icon: Zap, count: 32, color: "bg-yellow-100 text-yellow-600" },
    { name: "Encanamento", icon: Wrench, count: 28, color: "bg-blue-100 text-blue-600" },
    { name: "Jardinagem", icon: TreePine, count: 19, color: "bg-green-100 text-green-600" },
    { name: "Pintura", icon: Paintbrush, count: 23, color: "bg-purple-100 text-purple-600" },
    { name: "Marcenaria", icon: Hammer, count: 15, color: "bg-orange-100 text-orange-600" },
  ]

  const featuredProviders = [
    {
      id: 1,
      name: "João Silva",
      service: "Eletricista",
      rating: 4.9,
      reviews: 127,
      price: "R$ 80/hora",
      location: "São Paulo, SP",
      avatar: "/placeholder.svg?height=60&width=60",
    },
    {
      id: 2,
      name: "Maria Santos",
      service: "Diarista",
      rating: 4.8,
      reviews: 89,
      price: "R$ 60/hora",
      location: "Rio de Janeiro, RJ",
      avatar: "/placeholder.svg?height=60&width=60",
    },
    {
      id: 3,
      name: "Pedro Costa",
      service: "Encanador",
      rating: 4.7,
      reviews: 156,
      price: "R$ 90/hora",
      location: "Belo Horizonte, MG",
      avatar: "/placeholder.svg?height=60&width=60",
    },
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
                  <h1 className="text-xl font-bold text-aqui-blue">Painel do Cliente</h1>
                  <p className="text-sm text-gray-500">Encontre o profissional ideal</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-aqui-blue text-white">Cliente</Badge>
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
                    <Calendar className="w-4 h-4 mr-2" />
                    Meus Agendamentos
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Heart className="w-4 h-4 mr-2" />
                    Favoritos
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
          <h2 className="text-3xl font-bold text-aqui-blue mb-2">Olá, {user.nome.split(" ")[0]}! 👋</h2>
          <p className="text-gray-600">Que tipo de serviço você precisa resolver hoje?</p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="p-6 border-l-4 border-l-aqui-orange">
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="O que você precisa resolver hoje?"
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-aqui-orange focus:border-transparent"
                />
              </div>
              <Button className="bg-aqui-orange hover:bg-aqui-orange-dark px-8 py-3 text-white">Buscar</Button>
            </div>
          </Card>
        </motion.div>

        {/* Categories */}
        <motion.div className="mb-8" variants={staggerChildren} initial="initial" animate="animate">
          <h3 className="text-2xl font-bold text-aqui-blue mb-6">Categorias Populares</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="p-4 hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-aqui-orange">
                  <div className="text-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 ${category.color}`}
                    >
                      <category.icon className="w-6 h-6" />
                    </div>
                    <h4 className="font-semibold text-gray-900">{category.name}</h4>
                    <p className="text-sm text-gray-500">{category.count} profissionais</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Featured Providers */}
        <motion.div variants={staggerChildren} initial="initial" animate="animate">
          <h3 className="text-2xl font-bold text-aqui-blue mb-6">Profissionais em Destaque</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProviders.map((provider, index) => (
              <motion.div key={provider.id} variants={fadeInUp}>
                <Card className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer border-l-4 border-l-aqui-orange">
                  <div className="flex items-start space-x-4">
                    <Avatar className="w-16 h-16">
                      <AvatarFallback className="text-lg bg-aqui-orange text-white">
                        {provider.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{provider.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{provider.service}</p>
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium ml-1">{provider.rating}</span>
                        </div>
                        <span className="text-sm text-gray-500">({provider.reviews} avaliações)</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500 mb-2">
                        <MapPin className="w-4 h-4 mr-1" />
                        {provider.location}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-aqui-orange">{provider.price}</span>
                        <Button size="sm" className="bg-aqui-orange hover:bg-aqui-orange-dark text-white">
                          Contratar
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          <motion.div variants={fadeInUp}>
            <Card className="p-6 bg-gradient-to-r from-aqui-orange to-aqui-orange-dark text-white">
              <CardHeader className="p-0 mb-4">
                <CardTitle className="text-white flex items-center">
                  <Clock className="w-6 h-6 mr-2" />
                  Agendamento Rápido
                </CardTitle>
                <CardDescription className="text-orange-100">
                  Precisa de um serviço urgente? Encontre profissionais disponíveis agora
                </CardDescription>
              </CardHeader>
              <Button variant="secondary" className="bg-white text-aqui-orange hover:bg-gray-100">
                Buscar Agora
              </Button>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="p-6 border-l-4 border-l-aqui-orange">
              <CardHeader className="p-0 mb-4">
                <CardTitle className="flex items-center">
                  <Heart className="w-6 h-6 mr-2 text-aqui-orange" />
                  Seus Favoritos
                </CardTitle>
                <CardDescription>Acesse rapidamente os profissionais que você mais gosta</CardDescription>
              </CardHeader>
              <Button
                variant="outline"
                className="border-aqui-orange text-aqui-orange hover:bg-aqui-orange hover:text-white bg-transparent"
              >
                Ver Favoritos
              </Button>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
