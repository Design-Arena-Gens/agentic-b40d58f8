import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Real Estate Instagram Bundle - 200 Canva Templates',
  description: 'Get instant access to 200 professionally designed real estate Instagram templates. Easy to edit in Canva. Boost your social media presence today!',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
