import './globals.css'
import { ReactNode } from 'react'
import Providers from '../components/Providers'

export const metadata = {
  title: 'Cricket Shop',
  description: 'Buy cricket equipment — bats, balls, pads, helmets and more'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}