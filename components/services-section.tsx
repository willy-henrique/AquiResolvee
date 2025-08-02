"use client"
import { motion } from "framer-motion"
import {
  Zap,
  Droplets,
  GlassWaterIcon as Water,
  Fan,
  PipetteIcon as Pipe,
  Tv,
  Settings,
  AirVent,
  Sparkles,
  Key,
  Gauge,
  BatteryCharging,
  Fuel,
  Battery,
  Shield,
} from "lucide-react"

export default function ServicesSection() {
  const servicesList = [
    { name: "Serviços elétricos", icon: Zap },
    { name: "Serviços hidráulicos", icon: Droplets },
    { name: "Limpeza de caixa d'água", icon: Water },
    { name: "Instalação de ventilador de teto", icon: Fan },
    { name: "Desentupimento simples", icon: Pipe },
    { name: "Instalação de suporte para TV, quadros e objetos", icon: Tv },
    { name: "Instalação de telas de segurança", icon: Shield },
    { name: "Manutenção em eletrodomésticos", icon: Settings },
    { name: "Manutenção e instalação de ar-condicionado", icon: AirVent },
    { name: "Faxina", icon: Sparkles },
    { name: "Chaveiro residencial e automotivo", icon: Key },
    { name: "Borracheiro", icon: Gauge },
    { name: "Pane elétrica (partida auxiliar)", icon: BatteryCharging },
    { name: "Pane seca", icon: Fuel },
    { name: "Disk bateria", icon: Battery },
  ]

  return (
    <motion.section
      id="servicos"
      className="py-16 bg-aqui-gray"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-aqui-blue mb-4">Serviços que você encontra aqui</h2>
          <p className="text-lg text-gray-600">Encontre o profissional ideal para cada necessidade</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {servicesList.map((service, index) => (
            <motion.div
              key={service.name}
              className="text-center p-4 bg-white rounded-xl hover:bg-aqui-orange/10 hover:border-aqui-orange border transition-all duration-300 cursor-pointer flex flex-col items-center justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <service.icon className="w-10 h-10 text-aqui-orange mx-auto mb-2" />
              <h3 className="text-gray-900 font-semibold text-sm md:text-base">{service.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
