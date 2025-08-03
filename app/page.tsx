"use client"
import { useState, Suspense, lazy } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Shield, MessageCircle, Menu, X, Phone, Users, Wrench } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"

// Lazy load sections for performance optimization
const HowItWorksSection = lazy(() => import("@/components/how-it-works-section"))
const ServicesSection = lazy(() => import("@/components/services-section"))
const TestimonialsSection = lazy(() => import("@/components/testimonials-section"))

export default function AquiResolvePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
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
    "https://wa.me/5527997155577?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20servi%C3%A7o%20pelo%20AquiResolve."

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
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Image
                src="/images/new-logo.png"
                alt="AquiResolve"
                width={240}
                height={64}
                className="h-16 w-auto"
                priority
              />
            </motion.div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center space-x-4">
              <a href="#home" className="text-gray-700 hover:text-aqui-orange transition-colors">
                Home
              </a>
              <a href="#como-funciona" className="text-gray-700 hover:text-aqui-orange transition-colors">
                Como Funciona
              </a>
              <a href="#servicos" className="text-gray-700 hover:text-aqui-orange transition-colors">
                Serviços
              </a>
              <a href="#feedbacks" className="text-gray-700 hover:text-aqui-orange transition-colors">
                Feedbacks
              </a>
              <Button
                onClick={() => window.open(whatsappLink, "_blank")}
                className="bg-aqui-orange hover:bg-aqui-orange-dark text-white shadow-md hover:shadow-lg"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Entre em Contato
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <Button variant="ghost" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                className="md:hidden mt-4 pb-4 border-t pt-4"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex flex-col space-y-4">
                  <a href="#home" className="text-gray-700 hover:text-aqui-orange transition-colors">
                    Home
                  </a>
                  <a href="#como-funciona" className="text-gray-700 hover:text-aqui-orange transition-colors">
                    Como Funciona
                  </a>
                  <a href="#servicos" className="text-gray-700 hover:text-aqui-orange transition-colors">
                    Serviços
                  </a>
                  <a href="#feedbacks" className="text-gray-700 hover:text-aqui-orange transition-colors">
                    Feedbacks
                  </a>
                  <Button
                    onClick={() => window.open(whatsappLink, "_blank")}
                    className="bg-aqui-orange hover:bg-aqui-orange-dark text-white"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Entre em Contato
                  </Button>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.section
        id="home"
        className="container mx-auto px-4 py-20 md:py-24 lg:py-32 text-center"
        variants={staggerChildren}
        initial="initial"
        animate="animate"
      >
        <div className="max-w-4xl mx-auto">
          <motion.h1 className="text-4xl md:text-5xl font-bold text-aqui-blue mb-4 leading-tight" variants={fadeInUp}>
            AquiResolve <br /> <span className="text-aqui-orange">Mão de Obra com Confiança</span>
          </motion.h1>
          <motion.p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto" variants={fadeInUp}>
            Soluções confiáveis em serviços rápidos, práticos e profissionais perto de você.
          </motion.p>

          {/* Stats */}
          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16" variants={staggerChildren}>
            <motion.div className="text-center" variants={fadeInUp}>
              <div className="text-xl font-semibold text-aqui-orange mb-1">10k+</div>
              <div className="text-gray-600 text-base">Clientes Atendidos</div>
            </motion.div>
            <motion.div className="text-center" variants={fadeInUp}>
              <div className="text-xl font-semibold text-aqui-orange mb-1">500+</div>
              <div className="text-gray-600 text-base">Prestadores Cadastrados</div>
            </motion.div>
            <motion.div className="text-center" variants={fadeInUp}>
              <div className="text-xl font-semibold text-aqui-orange mb-1">4.9★</div>
              <div className="text-gray-600 text-base">Avaliação média</div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Services Section (Lazy Loaded) */}
      <Suspense fallback={<div className="py-16 text-center">Carregando serviços...</div>}>
        <ServicesSection />
      </Suspense>

      {/* How It Works Section (Lazy Loaded) */}
      <Suspense fallback={<div className="py-16 text-center">Carregando...</div>}>
        <HowItWorksSection />
      </Suspense>

      {/* Call to Action Section */}
      <motion.div
        className="container mx-auto px-4 py-12 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <h3 className="text-3xl md:text-4xl font-bold text-aqui-blue mb-4 leading-tight">
          Pronto para resolver seu problema?
        </h3>
        <p className="text-base md:text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Seja você um cliente em busca de soluções ou um profissional querendo expandir seus serviços, o AquiResolve é
          o seu lugar!
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              size="lg"
              className="bg-aqui-orange hover:bg-aqui-orange-dark text-white px-10 py-5 text-lg font-semibold rounded-full shadow-md"
              onClick={() => alert("Funcionalidade 'Entrar como Cliente' em desenvolvimento!")}
            >
              <Users className="w-5 h-5 mr-2" />
              Entrar como Cliente
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-aqui-orange text-aqui-orange hover:bg-aqui-orange hover:text-white px-10 py-5 text-lg font-semibold rounded-full bg-transparent"
              onClick={() => router.push("/prestador/cadastro")}
            >
              <Wrench className="w-5 h-5 mr-2" />
              Entrar como Prestador
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              size="lg"
              className="bg-green-500 hover:bg-green-600 text-white px-10 py-5 text-lg font-semibold rounded-full shadow-md"
              onClick={() => window.open(whatsappLink, "_blank")}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Fale pelo WhatsApp
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Testimonials Section (Lazy Loaded) */}
      <Suspense fallback={<div className="py-16 text-center">Carregando depoimentos...</div>}>
        <TestimonialsSection />
      </Suspense>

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
                loading="lazy"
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
