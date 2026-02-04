import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tiny Journal Press',
  description: 'Generate your journal prompts with Tiny Journal Press and share your thoughts with the world',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/geist@1.2.2/dist/fonts/geist-sans/style.min.css"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Fraunces:wght@400;500;600&family=Inter:wght@400;500;600&display=swap"
        />
      </head>
      <body style={{ fontFamily: 'Geist, system-ui, sans-serif' }}>{children}</body>
    </html>
  )
}
