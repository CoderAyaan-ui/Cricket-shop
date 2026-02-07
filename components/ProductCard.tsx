'use client'
import Image from 'next/image'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

export default function ProductCard({ product }: any) {
  const { add } = useContext(CartContext)
  return (
    <div className="border rounded p-3">
      <div className="h-40 bg-gray-100 flex items-center justify-center mb-3">
        {product.image ? <Image src={product.image} alt={product.title} width={200} height={160} /> : <div className="text-sm text-gray-500">No image</div>}
      </div>
      <h3 className="font-semibold">{product.title}</h3>
      <p className="text-sm text-gray-600">{product.brand} • {product.material}</p>
      <p className="mt-2 font-bold">₹{product.price}</p>
      <div className="mt-3 flex gap-2">
        <button onClick={() => add({ id: product.id, title: product.title, price: product.price, quantity: 1 })} className="btn-olive">Add to cart</button>
        <a href={`/product/${product.id}`} className="text-sm text-gray-700 underline">Details</a>
      </div>
    </div>
  )
}