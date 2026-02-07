'use client'
import { createContext, useEffect, useState, ReactNode } from 'react'

export type CartItem = { id: string; title: string; price: number; quantity: number }

export const CartContext = createContext({ items: [] as CartItem[], add: (it: CartItem) => {}, remove: (id: string) => {}, clear: () => {} })

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    const raw = localStorage.getItem('cart')
    if (raw) setItems(JSON.parse(raw))
  }, [])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items))
  }, [items])

  function add(it: CartItem) {
    setItems(prev => {
      const found = prev.find(p => p.id === it.id)
      if (found) return prev.map(p => p.id === it.id ? { ...p, quantity: p.quantity + it.quantity } : p)
      return [...prev, it]
    })
  }
  function remove(id: string) {
    setItems(prev => prev.filter(p => p.id !== id))
  }
  function clear() {
    setItems([])
  }

  return <CartContext.Provider value={{ items, add, remove, clear }}>{children}</CartContext.Provider>
}