'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Check, X } from 'lucide-react'

const comparisonData = [
  { feature: 'Prompts prontos', others: false, boostmind: true },
  { feature: 'Mini-curso em vídeo', others: false, boostmind: true },
  { feature: 'Template Dashboard Notion', others: false, boostmind: true },
  { feature: 'Fluxos de trabalho com IA', others: false, boostmind: true },
  { feature: 'Atualizações gratuitas', others: false, boostmind: true },
  { feature: 'Suporte e comunidade', others: false, boostmind: true },
]

export default function Comparison() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Por que escolher <span className="gradient-text">BoostMind AI</span>?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Veja a diferença que fazemos
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl"
          >
            {/* Table Header */}
            <div className="grid grid-cols-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 font-bold text-lg">
              <div>Item</div>
              <div className="text-center">Outros ebooks</div>
              <div className="text-center">BoostMind AI</div>
            </div>

            {/* Table Body */}
            <div className="bg-white dark:bg-gray-800">
              {comparisonData.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                  className={`grid grid-cols-3 p-6 border-b border-gray-200 dark:border-gray-700 ${
                    index % 2 === 0
                      ? 'bg-gray-50 dark:bg-gray-700/30'
                      : 'bg-white dark:bg-gray-800'
                  }`}
                >
                  <div className="font-medium text-gray-900 dark:text-white">
                    {item.feature}
                  </div>
                  <div className="flex justify-center">
                    {item.others ? (
                      <Check className="text-green-500" size={24} />
                    ) : (
                      <X className="text-red-500" size={24} />
                    )}
                  </div>
                  <div className="flex justify-center">
                    {item.boostmind ? (
                      <Check className="text-green-500" size={24} />
                    ) : (
                      <X className="text-red-500" size={24} />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="text-center mt-8"
          >
            <a
              href="#preco"
              className="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            >
              Escolher BoostMind AI
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

