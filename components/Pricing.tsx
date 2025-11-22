'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Check, Zap, Clock, Gift, ArrowRight } from 'lucide-react'

const features = [
  { icon: Zap, text: 'Ebook completo em PDF' },
  { icon: Clock, text: 'Mini-curso em vídeo' },
  { icon: Gift, text: 'Bônus exclusivos' },
  { icon: Check, text: 'Acesso imediato' },
  { icon: Check, text: 'Atualizações gratuitas' },
]

export default function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="preco" className="py-24 bg-gradient-to-b from-white via-gray-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-block mb-4"
          >
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg">
              ⚡ OFERTA POR TEMPO LIMITADO
            </span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Invista no seu <span className="gradient-text">futuro</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Um investimento único que transforma sua produtividade para sempre
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ delay: 0.3, duration: 0.6, type: 'spring' }}
            className="relative"
          >
            {/* Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl blur opacity-75"></div>
            
            <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-purple-500">
              {/* Header */}
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
                  Pacote Completo
                </h3>
                <div className="flex items-baseline justify-center gap-2 mb-4">
                  <span className="text-5xl font-bold gradient-text">R$ 29</span>
                  <span className="text-gray-500 dark:text-gray-400 line-through text-xl">
                    R$ 97
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  Pagamento único • Sem mensalidades
                </p>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {features.map((feature, index) => {
                  const Icon = feature.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                      className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="text-white" size={20} />
                      </div>
                      <span className="text-gray-700 dark:text-gray-300 font-medium">
                        {feature.text}
                      </span>
                    </motion.div>
                  )
                })}
              </div>

              {/* CTA Button */}
              <motion.a
                href="#"
                className="block w-full text-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all flex items-center justify-center gap-2 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Comprar Agora
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </motion.a>

              {/* Guarantee */}
              <p className="text-center mt-6 text-sm text-gray-500 dark:text-gray-400">
                ✅ Garantia de 7 dias ou seu dinheiro de volta
              </p>
            </div>
          </motion.div>

          {/* Value Proposition */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-center mt-8"
          >
            <p className="text-gray-600 dark:text-gray-400">
              <span className="font-bold text-purple-600 dark:text-purple-400">Economia de 70%</span> nesta oferta especial
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

