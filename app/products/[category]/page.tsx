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

  return (
    <div className="grid grid-cols-4 gap-4">
      <aside className="col-span-1"><Filters onChange={setFilters} /></aside>
      <section className="col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </section>
    </div>
  )
}