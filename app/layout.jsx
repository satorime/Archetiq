import { Fraunces, Inter } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['900'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata = {
  title: 'Archetiq — Discover Your Career Archetype',
  description: '6 questions. One honest answer. No performance required.',
  openGraph: {
    title: 'Archetiq — Discover Your Career Archetype',
    description: '6 questions. One honest answer. No performance required.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body
        style={{
          backgroundColor: '#0f0f0f',
          color: '#e8e4dc',
          minHeight: '100vh',
          fontFamily: 'var(--font-body, Inter, system-ui, sans-serif)',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        }}
      >
        {children}
      </body>
    </html>
  )
}
