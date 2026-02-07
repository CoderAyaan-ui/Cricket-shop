'use client'
import Link from 'next/link'
import { useState, useContext } from 'react'
import { CartContext } from '../context/CartContext'

export default function NavBar() {
  const [q, setQ] = useState('')
  const { items } = useContext(CartContext)

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow z-50 h-16">
      <div className="max-w-6xl mx-auto h-full flex items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-bold text-olive-700 text-lg">CricketShop</Link>
          <Link href="/about" className="text-sm text-gray-700">About</Link>
          <Link href="/products/bat" className="text-sm text-gray-700">Bats</Link>
          <Link href="/products/balls" className="text-sm text-gray-700">Balls</Link>
          <Link href="/products/pads" className="text-sm text-gray-700">Pads</Link>
        </div>

        <div className="flex items-center gap-4">
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search products..." className="border rounded px-3 py-1" />
          <Link href="/cart" className="relative">
            <span className="btn-olive">Cart</span>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{items.length}</span>
          </Link>
          <Link href="/login" className="text-sm text-gray-700">Login</Link>
        </div>
      </div>
    </nav>
  )
}