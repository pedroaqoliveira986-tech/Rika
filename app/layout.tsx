import './globals.css'
import { ReactNode } from 'react'
import Header from '@/components/header'
import Footer from '@/components/footer'

export const metadata = {
  title: 'RUNA CHAOS - Servidor Minecraft',
  description: 'Landing page do servidor RUNA CHAOS',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-neutral-900 text-neutral-100 antialiased">
        <Header />
        <main className="min-h-[70vh]">{children}</main>
        <Footer />
      </body>
    </html>
  )
}