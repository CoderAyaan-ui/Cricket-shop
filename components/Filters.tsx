'use client'
import { useState } from 'react'

export default function Filters({ onChange }: any) {
  const [brand, setBrand] = useState('')
  const [color, setColor] = useState('')
  const [material, setMaterial] = useState('')
  const [size, setSize] = useState('')
  const [sort, setSort] = useState('')

  function apply() {
    onChange({ brand, color, material, size, sort })
  }

  return (
    <div className="border rounded p-3">
      <div className="flex flex-wrap gap-2">
        <input placeholder="Brand" value={brand} onChange={e => setBrand(e.target.value)} className="border px-2 py-1" />
        <input placeholder="Color" value={color} onChange={e => setColor(e.target.value)} className="border px-2 py-1" />
        <input placeholder="Material" value={material} onChange={e => setMaterial(e.target.value)} className="border px-2 py-1" />
        <select value={size} onChange={e => setSize(e.target.value)} className="border px-2 py-1">
          <option value="">Size</option>
          <option>XS</option>
          <option>S</option>
          <option>M</option>
          <option>L</option>
          <option>XL</option>
        </select>
        <select value={sort} onChange={e => setSort(e.target.value)} className="border px-2 py-1">
          <option value="">Sort</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
        <button onClick={apply} className="btn-olive">Apply</button>
      </div>
    </div>
  )
}