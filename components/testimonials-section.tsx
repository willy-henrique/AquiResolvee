"use client"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Star } from "lucide-react"
import Image from "next/image"

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Ana Paula S.",
      avatar: "/placeholder.svg?height=60&width=60",
      rating: 5,
      comment: "O serviço foi rápido e os profissionais são super educados. Recomendo!",
    },
    {
      name: "Carlos Eduardo M.",
      avatar: "/placeholder.svg?height=60&width=60",
      rating: 5,
      comment: "Resolvi meu problema de forma prática e segura. Excelente atendimento!",
    },
    {
      name: "Fernanda L.",
      avatar: "/placeholder.svg?height=60&width=60",
      rating: 4,
      comment: "Equipe pontual e com ótimo preço. Com certeza usarei novamente.",
    },
  ]

  return (
    <motion.section
      id="feedbacks"
      className="py-16 bg-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-aqui-blue mb-4">O que nossos clientes dizem</h2>
          <p className="text-lg text-gray-600">Histórias reais de quem confia no AquiResolve</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <Card className="p-6 h-full flex flex-col justify-between shadow-md hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-aqui-orange">
                <CardContent className="p-0">
                  <div className="flex items-center mb-4">
                    <Image
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={`Foto de ${testimonial.name}`}
                      width={60}
                      height={60}
                      className="rounded-full object-cover mr-4"
                    />
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900">{testimonial.name}</h3>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < testimonial.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-aqui-blue text-aqui-blue hover:bg-aqui-blue hover:text-white px-8 py-4 text-lg font-semibold rounded-full bg-transparent"
            onClick={() => alert("Funcionalidade 'Ver mais depoimentos' em desenvolvimento!")}
          >
            Ver mais depoimentos
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </motion.section>
  )
}
