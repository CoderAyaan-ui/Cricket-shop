import './globals.css'
import { ReactNode } from 'react'
import NavBar from '../components/NavBar'
import { CartProvider } from '../context/CartContext'

export const metadata = {
  title: 'Cricket Shop',
  description: 'Buy cricket equipment — bats, balls, pads, helmets and more'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <NavBar />
          <div className="fixed-navbar-spacer" />
          <main className="max-w-6xl mx-auto p-4">{children}</main>
        </CartProvider>
      </body>
    </html>
  )
}