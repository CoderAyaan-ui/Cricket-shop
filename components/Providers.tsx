'use client'
import { SessionProvider } from 'next-auth/react'
import { ReactNode } from 'react'
import { CartProvider } from '../context/CartContext'
import NavBar from './NavBar'

interface ProvidersProps {
  children: ReactNode
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <SessionProvider>
      <CartProvider>
        <NavBar />
        <div className="fixed-navbar-spacer" />
        <main className="max-w-6xl mx-auto p-4">{children}</main>
      </CartProvider>
    </SessionProvider>
  )
}
