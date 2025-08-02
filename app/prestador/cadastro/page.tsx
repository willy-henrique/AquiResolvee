"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  CheckCircle,
  DollarSign,
  Calendar,
  Star,
  MessageCircle,
  ArrowLeft,
  UserPlus,
  FileText,
  ThumbsUp,
  Phone,
  Shield,
} from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function PrestadorCadastroPage() {
  const router = useRouter()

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

  const whatsappLink =
    "https://wa.me/5527997155577?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20como%20me%20cadastrar%20como%20prestador%20no%20AquiResolve."

  return (
    <div className="min-h-screen bg-gradient-to-br from-aqui-gray to-white">
      {/* Header */}
      <motion.header
        className="bg-white shadow-sm border-b sticky top-0 z-50"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              className="flex items-center space-x-2 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              onClick={() => router.push("/")}
            >
              <Image
                src="/images/logo-aquiresolve.png"
                alt="AquiResolve"
                width={180}
                height={40}
                className="h-10 w-auto"
              />
            </motion.div>
            <Button onClick={() => router.push("/")} variant="ghost" className="text-aqui-blue hover:text-aqui-orange">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Início
            </Button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section for Providers */}
      <motion.section
        className="container mx-auto px-4 py-20 md:py-24 lg:py-32 text-center"
        variants={staggerChildren}
        initial="initial"
        animate="animate"
      >
        <div className="max-w-4xl mx-auto">
          <motion.h1 className="text-4xl md:text-5xl font-bold text-aqui-blue mb-4 leading-tight" variants={fadeInUp}>
            Seja um Prestador <br /> <span className="text-aqui-orange">Expanda seus serviços com o AquiResolve</span>
          </motion.h1>
          <motion.p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto" variants={fadeInUp}>
            Conecte-se a milhares de clientes em sua região e gerencie seus agendamentos de forma eficiente.
          </motion.p>
          <motion.div className="flex flex-col md:flex-row gap-4 justify-center" variants={fadeInUp}>
            <Button
              size="lg"
              className="bg-aqui-orange hover:bg-aqui-orange-dark text-white px-10 py-5 text-lg font-semibold rounded-full"
              onClick={() => window.open(whatsappLink, "_blank")}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Quero ser Prestador!
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-aqui-blue text-aqui-blue hover:bg-aqui-blue hover:text-white px-10 py-5 text-lg font-semibold rounded-full bg-transparent"
              onClick={() => router.push("/#como-funciona")}
            >
              <FileText className="w-5 h-5 mr-2" />
              Ver Como Funciona
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* How It Works for Providers Section */}
      <motion.section
        className="py-16 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-aqui-blue mb-4">Como funciona para você, Prestador?</h2>
            <p className="text-lg text-gray-600">Um processo simples para você começar a lucrar!</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div
              className="text-center p-6 rounded-lg shadow-md border-l-4 border-l-aqui-orange"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <div className="w-16 h-16 bg-aqui-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserPlus className="w-8 h-8 text-aqui-orange" />
              </div>
              <h3 className="font-bold text-xl text-aqui-blue mb-2">1. Cadastre-se</h3>
              <p className="text-gray-700">Preencha seus dados e informações sobre seus serviços.</p>
            </motion.div>
            <motion.div
              className="text-center p-6 rounded-lg shadow-md border-l-4 border-l-aqui-blue"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <div className="w-16 h-16 bg-aqui-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-aqui-blue" />
              </div>
              <h3 className="font-bold text-xl text-aqui-blue mb-2">2. Aprovação</h3>
              <p className="text-gray-700">Nossa equipe verifica seu perfil para garantir a segurança de todos.</p>
            </motion.div>
            <motion.div
              className="text-center p-6 rounded-lg shadow-md border-l-4 border-l-aqui-orange"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <div className="w-16 h-16 bg-aqui-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <ThumbsUp className="w-8 h-8 text-aqui-orange" />
              </div>
              <h3 className="font-bold text-xl text-aqui-blue mb-2">3. Comece a Atender</h3>
              <p className="text-gray-700">Receba solicitações, gerencie sua agenda e aumente seus ganhos!</p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Benefits for Providers Section */}
      <motion.section
        className="py-16 bg-aqui-gray"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-aqui-blue mb-4">
              Vantagens de ser um Prestador AquiResolve
            </h2>
            <p className="text-lg text-gray-600">Benefícios exclusivos para impulsionar sua carreira</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              className="p-6 bg-white rounded-lg shadow-md border-l-4 border-l-aqui-orange flex items-start space-x-4"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <DollarSign className="w-8 h-8 text-aqui-orange flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-xl text-aqui-blue mb-2">Aumento de Ganhos</h3>
                <p className="text-gray-700">Acesse uma vasta base de clientes e aumente sua renda.</p>
              </div>
            </motion.div>
            <motion.div
              className="p-6 bg-white rounded-lg shadow-md border-l-4 border-l-aqui-blue flex items-start space-x-4"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <Calendar className="w-8 h-8 text-aqui-blue flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-xl text-aqui-blue mb-2">Flexibilidade de Agenda</h3>
                <p className="text-gray-700">Gerencie seus horários e aceite serviços quando quiser.</p>
              </div>
            </motion.div>
            <motion.div
              className="p-6 bg-white rounded-lg shadow-md border-l-4 border-l-aqui-orange flex items-start space-x-4"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <Star className="w-8 h-8 text-aqui-orange flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-xl text-aqui-blue mb-2">Reputação e Credibilidade</h3>
                <p className="text-gray-700">Construa um perfil sólido com avaliações de clientes satisfeitos.</p>
              </div>
            </motion.div>
            <motion.div
              className="p-6 bg-white rounded-lg shadow-md border-l-4 border-l-aqui-blue flex items-start space-x-4"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <MessageCircle className="w-8 h-8 text-aqui-blue flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-xl text-aqui-blue mb-2">Suporte Dedicado</h3>
                <p className="text-gray-700">Conte com nossa equipe para qualquer dúvida ou problema.</p>
              </div>
            </motion.div>
            <motion.div
              className="p-6 bg-white rounded-lg shadow-md border-l-4 border-l-aqui-orange flex items-start space-x-4"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <CheckCircle className="w-8 h-8 text-aqui-orange flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-xl text-aqui-blue mb-2">Segurança e Confiança</h3>
                <p className="text-gray-700">Plataforma segura para você e seus clientes.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Call to Action for Registration */}
      <motion.section
        className="py-16 bg-gradient-to-r from-aqui-orange to-aqui-orange-dark text-white text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Pronto para impulsionar sua carreira?</h2>
          <p className="text-lg text-white/90 mb-10">
            Junte-se à comunidade AquiResolve e comece a transformar seu trabalho!
          </p>
          <Button
            size="lg"
            className="bg-white text-aqui-orange hover:bg-gray-100 px-10 py-5 text-lg font-semibold rounded-full"
            onClick={() => window.open(whatsappLink, "_blank")}
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Fale Conosco para Cadastrar!
          </Button>
        </div>
      </motion.section>

      {/* WhatsApp Float Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <Button
          size="lg"
          className="bg-green-500 hover:bg-green-600 text-white rounded-full w-16 h-16 shadow-lg"
          onClick={() => window.open(whatsappLink, "_blank")}
        >
          <MessageCircle className="w-8 h-8" />
        </Button>
      </motion.div>

      {/* Footer */}
      <footer className="bg-aqui-blue text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <Image
                src="/images/aqui-resolve-logo.png"
                alt="AquiResolve"
                width={180}
                height={40}
                className="h-10 w-auto mb-4"
              />
              <p className="text-white/80">Mão de obra com confiança para sua casa e empresa.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contato</h3>
              <div className="space-y-2 text-white/80">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>(27) 99715-5577</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4" />
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Links</h3>
              <div className="space-y-2 text-white/80">
                <a href="#" className="hover:underline">
                  Sobre Nós
                </a>
                <a href="#" className="hover:underline">
                  Termos de Uso
                </a>
                <a href="#" className="hover:underline">
                  Política de Privacidade
                </a>
              </div>
            </div>
          </div>
          <Separator className="my-8 bg-white/20" />
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <div className="text-white/60 mb-2 md:mb-0">
              <p>&copy; 2024 AquiResolve. Todos os direitos reservados.</p>
              <p className="text-xs mt-1">Esta página é apenas informativa, não requer cadastro.</p>
            </div>
            <div>
              <Button
                variant="ghost"
                size="sm"
                className="text-white/40 hover:text-white/60 text-xs"
                onClick={() => router.push("/admin/login")}
              >
                <Shield className="w-3 h-3 mr-1" />
                Admin
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
