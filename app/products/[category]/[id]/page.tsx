'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useContext } from 'react'
import { CartContext } from '../../../../context/CartContext'

export default function ProductPage({ params }: any) {
  const { id } = params
  const [product, setProduct] = useState<any>(null)
  const router = useRouter()
  const { add } = useContext(CartContext)

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/products?id=${id}`)
      const data = await res.json()
      setProduct(data)
    }
    load()
  }, [id])

  if (!product) return <div>Loading...</div>

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="col-span-1">
        <div className="h-96 bg-gray-100 flex items-center justify-center">Image</div>
      </div>
      <div className="col-span-2">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="text-gray-600 mt-2">{product.description}</p>
        <p className="mt-4 text-xl font-bold">₹{product.price}</p>
        <div className="mt-4 flex gap-3">
          <button className="btn-olive" onClick={() => add({ id: product.id, title: product.title, price: product.price, quantity: 1 })}>Add to cart</button>
          <button className="border px-3 py-1" onClick={() => router.back()}>Back</button>
        </div>
      </div>
    </div>
  )
}