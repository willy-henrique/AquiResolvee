"use client"
import { motion } from "framer-motion"
import { ListFilter, CalendarCheck, ThumbsUp } from "lucide-react"

export default function HowItWorksSection() {
  return (
    <motion.section
      id="como-funciona"
      className="py-16 bg-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-aqui-blue mb-4">Como funciona o Aqui Resolve?</h2>
          <p className="text-lg text-gray-600">Simples, rápido e eficiente para você!</p>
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
              <ListFilter className="w-8 h-8 text-aqui-orange" />
            </div>
            <h3 className="font-bold text-xl text-aqui-blue mb-2">1. Escolha o serviço</h3>
            <p className="text-gray-700">Selecione entre serviços elétricos, hidráulicos, limpeza e mais.</p>
          </motion.div>
          <motion.div
            className="text-center p-6 rounded-lg shadow-md border-l-4 border-l-aqui-blue"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, amount: 0.5 }}
          >
            <div className="w-16 h-16 bg-aqui-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CalendarCheck className="w-8 h-8 text-aqui-blue" />
            </div>
            <h3 className="font-bold text-xl text-aqui-blue mb-2">2. Agende com segurança</h3>
            <p className="text-gray-700">Informe data e endereço. Nós direcionamos um profissional ideal para vc.</p>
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
            <h3 className="font-bold text-xl text-aqui-blue mb-2">3. Problema resolvido</h3>
            <p className="text-gray-700">Profissional realiza o serviço e você paga com tranquilidade.</p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
