'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, Target, FileText, Rocket, Clock, Sparkles } from 'lucide-react'

const benefits = [
  {
    icon: Zap,
    title: 'Fluxos de trabalho prontos',
    description: 'Templates e processos testados que você pode aplicar imediatamente no seu dia a dia.',
  },
  {
    icon: Target,
    title: 'Organização real',
    description: 'Sistemas práticos de produtividade que realmente funcionam, não apenas teoria.',
  },
  {
    icon: FileText,
    title: 'Templates exclusivos',
    description: 'Acesso a prompts e templates prontos para usar com ChatGPT, Claude e outras IAs.',
  },
  {
    icon: Rocket,
    title: 'Técnicas aplicáveis',
    description: 'Métodos que você pode implementar hoje mesmo e ver resultados imediatos.',
  },
  {
    icon: Clock,
    title: 'Economia de tempo',
    description: 'Reduza horas de trabalho repetitivo e foque no que realmente importa.',
  },
  {
    icon: Sparkles,
    title: 'Automações simples',
    description: 'Aprenda a criar automações práticas sem precisar ser programador.',
  },
]

export default function Benefits() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section className="py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-5xl font-bold mb-4"
          >
            <span className="gradient-text">Benefícios</span> que transformam
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Tudo que você precisa para multiplicar sua produtividade com IA
          </motion.p>
        </motion.div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:border-purple-500 dark:hover:border-purple-500"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {benefit.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

