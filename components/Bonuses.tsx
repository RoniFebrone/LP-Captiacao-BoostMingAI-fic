'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Gift, FileText, Layout, Sparkles } from 'lucide-react'

const bonuses = [
  {
    icon: Sparkles,
    title: '100 Prompts Prontos',
    description: 'Pacote completo com prompts testados e aprovados para ChatGPT, Claude e outras IAs.',
    value: 'R$ 47',
  },
  {
    icon: FileText,
    title: 'Checklist de Produtividade 10X',
    description: 'PDF editável com checklist completo para implementar todas as técnicas do ebook.',
    value: 'R$ 27',
  },
  {
    icon: Layout,
    title: 'Template Dashboard Notion',
    description: 'Dashboard profissional no Notion para organizar seus projetos e tarefas com IA.',
    value: 'R$ 37',
  },
]

export default function Bonuses() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900/10">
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
            <Gift className="text-purple-600 dark:text-purple-400" size={48} />
          </motion.div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Bônus Exclusivos</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Ganhe estes bônus valiosos ao adquirir o BoostMind AI hoje
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {bonuses.map((bonus, index) => {
            const Icon = bonus.icon
            return (
              <motion.div
                key={index}
                ref={ref}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative group"
              >
                {/* Neon Border Effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-2xl opacity-75 group-hover:opacity-100 blur transition-opacity"></div>
                
                <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-8 border-2 border-transparent group-hover:border-purple-500 dark:group-hover:border-purple-500 transition-all">
                  {/* Value Badge */}
                  <div className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                    {bonus.value}
                  </div>

                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="text-white" size={32} />
                  </div>

                  <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                    {bonus.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {bonus.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Total Value */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <div className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-bold text-xl shadow-lg">
            Valor total dos bônus: <span className="line-through opacity-75">R$ 111</span> <span className="text-yellow-300">GRÁTIS</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

