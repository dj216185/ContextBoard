import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'ContextBoard — AI evidence guide', template: '%s · ContextBoard' },
  description: 'Find published evidence for choosing AI tools for documents, code, and academic research.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
