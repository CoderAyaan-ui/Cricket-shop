'use client'
import { useEffect, useState } from 'react'
import ProductCard from '../../../components/ProductCard'
import Filters from '../../../components/Filters'

export default function CategoryPage({ params }: any) {
  const { category } = params
  const [products, setProducts] = useState<any[]>([])
  const [filters, setFilters] = useState({})

  useEffect(() => {
    async function load() {
      const qs = new URLSearchParams({ ...(filters as any), category })
      const res = await fetch(`/api/products?${qs.toString()}`)
      const data = await res.json()
      setProducts(data)
    }
    load()
  }, [category, filters])

  // If viewing bats, show top filters and product images prominently
  if (category === 'bat') {
    return (
      <div className="space-y-4">
        <div className="">
          <Filters onChange={setFilters} />
        </div>
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(p => (
            <div key={p.id} className="border rounded p-3 flex flex-col">
              <div className="h-56 bg-gray-100 flex items-center justify-center mb-3">
                {p.image ? <img src={p.image} alt={p.title} className="object-cover w-full h-full" /> : <div className="text-sm text-gray-500">No image</div>}
              </div>
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-600">{p.brand} • {p.material}</p>
              <p className="mt-2 font-bold">₹{p.price}</p>
              <div className="mt-3">
                <button onClick={() => {
                  // client-side cart context used inside ProductCard; simple fallback
                  const ev = new CustomEvent('add-to-cart', { detail: { id: p.id, title: p.title, price: p.price, quantity: 1 } })
                  window.dispatchEvent(ev)
                }} className="btn-olive">Add to cart</button>
              </div>
            </div>
          ))}
        </section>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-4 gap-4">
      <aside className="col-span-1"><Filters onChange={setFilters} /></aside>
      <section className="col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </section>
    </div>
  )
}