'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckCircle2 } from 'lucide-react'

const learnings = [
  'Como usar IA para eliminar tarefas repetitivas',
  'Técnicas modernas de gestão de tempo com IA',
  'Como criar automações simples e eficazes',
  'Como usar assistentes e agentes de IA',
  'Como estruturar seu dia com produtividade 10X',
  'Integração de IA no seu fluxo de trabalho atual',
  'Prompts avançados para resultados profissionais',
  'Ferramentas essenciais de IA para produtividade',
]

export default function Content() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="conteudo" className="py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content List */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              O que você vai <span className="gradient-text">aprender</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              Um conteúdo completo e prático para transformar sua relação com a produtividade usando Inteligência Artificial.
            </p>

            <div className="space-y-4">
              {learnings.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-start gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-purple-500 dark:hover:border-purple-500 transition-colors"
                >
                  <CheckCircle2 className="text-purple-600 dark:text-purple-400 flex-shrink-0 mt-1" size={24} />
                  <span className="text-gray-700 dark:text-gray-300 text-lg">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Ebook/Content Mockup */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-1 shadow-2xl">
              <div className="bg-white dark:bg-gray-900 rounded-3xl p-8">
                {/* Mockup Content */}
                <div className="space-y-6">
                  <div className="h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg w-3/4"></div>
                  <div className="space-y-3">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/5"></div>
                  </div>
                  <div className="h-48 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl"></div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-11/12"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-10/12"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="h-24 bg-gray-100 dark:bg-gray-800 rounded-lg"></div>
                    <div className="h-24 bg-gray-100 dark:bg-gray-800 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              className="absolute -top-6 -left-6 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full font-bold shadow-lg text-sm"
              animate={{
                rotate: [0, -5, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              📚 Ebook Completo
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -right-6 bg-blue-500 text-white px-4 py-2 rounded-full font-bold shadow-lg text-sm"
              animate={{
                rotate: [0, 5, -5, 5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.5,
              }}
            >
              🎥 Mini-Curso
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

