"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Shield, Mail, Lock, Eye, ArrowRight } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function AdminLogin() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-aqui-blue to-aqui-blue-light flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-2xl border-0">
          <CardHeader className="text-center pb-6">
            <motion.div className="flex items-center justify-center mb-4" whileHover={{ scale: 1.05 }}>
              <Image
                src="/images/logo-aquiresolve.png"
                alt="AquiResolve"
                width={180}
                height={40}
                className="h-10 w-auto"
              />
            </motion.div>

            <div className="w-16 h-16 bg-aqui-orange rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>

            <CardTitle className="text-2xl font-bold text-aqui-blue">Acesso Administrativo</CardTitle>
            <CardDescription>Entre com suas credenciais de administrador</CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              <div>
                <Label htmlFor="email">Email do Administrador</Label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@aquiresolve.com"
                    className="pl-10 focus:ring-aqui-orange focus:border-aqui-orange"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="password">Senha</Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Sua senha de administrador"
                    className="pl-10 pr-10 focus:ring-aqui-orange focus:border-aqui-orange"
                    required
                  />
                  <button type="button" className="absolute right-3 top-3 text-gray-400 hover:text-gray-600">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-aqui-orange hover:bg-aqui-orange-dark py-6 text-lg font-medium text-white"
                disabled={true} // Disable as functionality is removed
              >
                Entrar como Admin
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </form>

            <div className="mt-6 text-center">
              <Button variant="ghost" className="text-gray-500 hover:text-gray-700" onClick={() => router.push("/")}>
                ← Voltar ao site
              </Button>
            </div>

            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <Shield className="w-5 h-5 text-red-500 mr-2" />
                <div>
                  <p className="text-red-700 font-medium text-sm">Área Restrita</p>
                  <p className="text-red-600 text-xs">Apenas administradores autorizados podem acessar esta área</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
