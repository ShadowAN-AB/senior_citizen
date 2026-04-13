import type { Metadata, Viewport } from 'next'
import dynamic from 'next/dynamic'
import { Nunito } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from "@/components/theme-provider"
import './globals.css'

const nunito = Nunito({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-nunito'
});

// Lazy-load interactive components to reduce initial hydration
const VoiceAssistant = dynamic(
  () => import('@/components/voice-assistant').then((mod) => mod.VoiceAssistant),
  { loading: () => null }
)

const GeminiChatbot = dynamic(
  () => import('@/components/gemini-chatbot').then((mod) => mod.GeminiChatbot),
  { loading: () => null }
)

export const metadata: Metadata = {
  title: 'DigiSaathi - Digital Literacy for Seniors',
  description: 'Learn digital skills with easy step-by-step guides. UPI payments, WhatsApp, online forms, and scam protection made simple for senior citizens.',
  applicationName: 'DigiSaathi',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    title: 'DigiSaathi - Digital Literacy for Seniors',
    description: 'Learn digital skills with easy step-by-step guides. UPI payments, WhatsApp, online forms, and scam protection made simple for senior citizens.',
    siteName: 'DigiSaathi',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DigiSaathi - Digital Literacy for Seniors',
    description: 'Learn digital skills with easy step-by-step guides for online safety and confidence.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f9f7f2' },
    { media: '(prefers-color-scheme: dark)', color: '#2d2926' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${nunito.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <VoiceAssistant />
          <GeminiChatbot />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
