'use client'
import { useContext, useMemo } from 'react'
import { CartContext } from '../../context/CartContext'

export default function CartPage() {
  const { items, clear, remove } = useContext(CartContext)
  const total = useMemo(() => items.reduce((s, i) => s + i.price * i.quantity, 0), [items])

  async function checkout() {
    const res = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items, success_url: window.location.origin + '/success', cancel_url: window.location.origin + '/cart' }) })
    const j = await res.json()
    if (j.url) window.location.href = j.url
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Cart</h1>
      <div className="mt-4">
        {items.length === 0 ? <div>Your cart is empty</div> : (
          <div>
            <ul>
              {items.map(it => (
                <li key={it.id} className="flex justify-between border-b py-2">
                  <div>{it.title} × {it.quantity}</div>
                  <div className="flex gap-2 items-center"><div>₹{it.price * it.quantity}</div><button onClick={() => remove(it.id)} className="text-sm text-red-500">Remove</button></div>
                </li>
              ))}
            </ul>
            <div className="mt-4 font-bold">Total: ₹{total}</div>
            <div className="mt-3 flex gap-2"><button onClick={checkout} className="btn-olive">Checkout</button><button onClick={clear} className="border px-3 py-1">Clear</button></div>
          </div>
        )}
      </div>
    </div>
  )
}