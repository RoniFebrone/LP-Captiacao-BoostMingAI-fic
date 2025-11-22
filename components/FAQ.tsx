'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Como recebo o ebook?',
    answer: 'Após a compra, você receberá um email com os links de acesso imediato. O ebook estará disponível para download em PDF e você também terá acesso à área de membros.',
  },
  {
    question: 'Funciona para iniciantes?',
    answer: 'Sim! O conteúdo foi desenvolvido pensando tanto em iniciantes quanto em pessoas que já usam IA. Começamos do básico e evoluímos para técnicas avançadas, sempre com exemplos práticos.',
  },
  {
    question: 'É mesmo útil no dia a dia?',
    answer: 'Absolutamente! Todos os métodos, templates e prompts foram testados em situações reais. Você pode aplicar imediatamente no seu trabalho, estudos ou projetos pessoais.',
  },
  {
    question: 'Tem reembolso?',
    answer: 'Sim! Oferecemos garantia incondicional de 7 dias. Se por qualquer motivo você não ficar satisfeito, devolvemos 100% do seu investimento, sem perguntas.',
  },
  {
    question: 'Inclui atualizações?',
    answer: 'Sim! Como a área de IA evolui rapidamente, você receberá todas as atualizações futuras do ebook e do curso gratuitamente, sem custo adicional.',
  },
  {
    question: 'O mini-curso é gravado?',
    answer: 'Sim, o mini-curso é totalmente gravado e você pode assistir quando quiser, quantas vezes quiser. Não há prazo para conclusão e você tem acesso vitalício.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Perguntas <span className="gradient-text">Frequentes</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Tire suas dúvidas sobre o BoostMind AI
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              ref={ref}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="mb-4"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-purple-500 dark:hover:border-purple-500 transition-all flex items-center justify-between gap-4 group"
              >
                <span className="font-semibold text-lg text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown
                    className={`text-gray-500 dark:text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors ${
                      openIndex === index ? 'text-purple-600 dark:text-purple-400' : ''
                    }`}
                    size={24}
                  />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-gray-600 dark:text-gray-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

