import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'StudyHub — All Notes, PYQs & Resources in One Place',
  description:
    'StudyHub is a premium student study portal to access subject-wise notes, previous year questions, syllabus, announcements and curated study resources in one place.',
  generator: 'v0.app',
  keywords: [
    'study notes',
    'previous year questions',
    'PYQ',
    'syllabus',
    'college resources',
    'student portal',
  ],
  openGraph: {
    title: 'StudyHub — All Notes, PYQs & Resources in One Place',
    description:
      'Access subject-wise notes, previous year questions, syllabus and curated study resources in one calm, well-organized place.',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfbf8' },
    { media: '(prefers-color-scheme: dark)', color: '#222220' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-background font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
