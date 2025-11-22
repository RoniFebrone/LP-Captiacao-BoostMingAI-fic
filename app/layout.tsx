import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'BoostMind AI — Produtividade 10X com Inteligência Artificial',
  description: 'Produza em 2 horas o que levaria 2 dias — usando IA do jeito certo. Métodos práticos, templates, prompts e fluxos de trabalho reais.',
  keywords: 'produtividade, inteligência artificial, IA, ChatGPT, automação, ebook, curso digital',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

