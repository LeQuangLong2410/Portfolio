import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { ClientRoot } from '@/components/layout/ClientRoot'

export const metadata: Metadata = {
  title: 'Le Quang Long | Portfolio',
  description: 'Frontend Developer from Vietnam. Building modern, performant web experiences with HTML, CSS, JavaScript React, Next.js.',
  keywords: ['Frontend Developer', 'React', 'Next.js', 'JavaScript', 'Web Development', 'Vietnam'],
  authors: [{ name: 'Le Quang Long', url: 'https://github.com/LeQuangLong2410' }],
  creator: 'Le Quang Long',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://lequanglong.dev',
    title: 'Le Quang Long | Frontend Developer',
    description: 'Frontend Developer from Vietnam. Building modern, performant web experiences.',
    siteName: 'Le Quang Long Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Le Quang Long | Frontend Developer',
    description: 'Frontend Developer from Vietnam. Building modern web experiences.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  metadataBase: new URL('https://lequanglong.dev'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#0d1117" />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <ClientRoot>
            {children}
          </ClientRoot>
        </ThemeProvider>
      </body>
    </html>
  )
}
