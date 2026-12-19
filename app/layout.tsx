import type { Metadata } from 'next'
import { Inter, Fraunces } from 'next/font/google'
import { site } from '@/lib/content/site'
import './globals.css'

const sans = Inter({ subsets: ['latin'], variable: '--font-sans' })
const display = Fraunces({ subsets: ['latin'], variable: '--font-display' })

export const metadata: Metadata = {
  title: {
    default: `${site.name} · ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
