'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function BatsPage() {
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedWillow, setSelectedWillow] = useState('')

  const sizes = [
    { value: 'SH', label: 'SH (Short Handle)' },
    { value: 'LH', label: 'LH (Long Handle)' },
    { value: 'H', label: 'H (Harro)' },
    { value: '6', label: '6 (Size 6)' }
  ]
  const brands = ['Kookaburra', 'Gray-Nicolls', 'Gunn & Moore', 'SS', 'CA', 'MRF']
  const willows = ['English Willow', 'Kashmir Willow']

  // Image mapping system - automatically matches images to bats based on filename patterns
  const getBatImage = (batName: string, brand: string) => {
    const imageMap: { [key: string]: string } = {
      'Kookaburra Kahuna': '/images/2A15130-KahunaProPlayersCricketBat-4_1600x.webp',
      'Gray-Nicolls Legend': '/images/Gray niccolls legend.jpg',
      'Gunn & Moore Original': '/images/Gun and Moore.jpg',
      'SS Ton': '/images/SS ton.jpg',
      'CA Power Plus': '/images/CA power plus.jpg',
      'MRF Genius': '/images/MRF genius.jpg'
    }
    
    // Return specific image if found, otherwise null (will be filtered out)
    return imageMap[batName] || null
  }

  // Sample bat products - only include bats with specific images
  const bats = [
    {
      id: 1,
      name: 'Kookaburra Kahuna',
      brand: 'Kookaburra',
      size: 'SH',
      willow: 'English Willow',
      price: 299.99,
      image: '/images/2A15130-KahunaProPlayersCricketBat-4_1600x.webp'
    },
    {
      id: 2,
      name: 'Gray-Nicolls Legend',
      brand: 'Gray-Nicolls',
      size: 'SH',
      willow: 'English Willow',
      price: 399.99,
      image: '/images/Gray niccolls legend.jpg'
    },
    {
      id: 3,
      name: 'Gunn & Moore Original',
      brand: 'Gunn & Moore',
      size: 'LH',
      willow: 'Kashmir Willow',
      price: 199.99,
      image: '/images/Gun and Moore.jpg'
    },
    {
      id: 4,
      name: 'SS Ton',
      brand: 'SS',
      size: 'SH',
      willow: 'English Willow',
      price: 249.99,
      image: '/images/SS ton.jpg'
    },
    {
      id: 5,
      name: 'CA Power Plus',
      brand: 'CA',
      size: 'H',
      willow: 'English Willow',
      price: 179.99,
      image: '/images/CA power plus.jpg'
    },
    {
      id: 6,
      name: 'MRF Genius',
      brand: 'MRF',
      size: 'SH',
      willow: 'English Willow',
      price: 349.99,
      image: '/images/MRF genius.jpg'
    }
  ]

  const filteredBats = bats.filter(bat => {
    return (
      (!selectedSize || bat.size === selectedSize) &&
      (!selectedBrand || bat.brand === selectedBrand) &&
      (!selectedWillow || bat.willow === selectedWillow)
    )
  })

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-olive-700 mb-8">Cricket Bats</h1>
      
      {/* Filtering Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Filter Options</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Size Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Size
            </label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-olive-500 focus:border-olive-500"
            >
              <option value="">All Sizes</option>
              {sizes.map(size => (
                <option key={size.value} value={size.value}>{size.label}</option>
              ))}
            </select>
          </div>

          {/* Brand Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Brand
            </label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-olive-500 focus:border-olive-500"
            >
              <option value="">All Brands</option>
              {brands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>

          {/* Willow Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Willow Type
            </label>
            <select
              value={selectedWillow}
              onChange={(e) => setSelectedWillow(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-olive-500 focus:border-olive-500"
            >
              <option value="">All Willow Types</option>
              {willows.map(willow => (
                <option key={willow} value={willow}>{willow}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Clear Filters Button */}
        <div className="mt-6">
          <button
            onClick={() => {
              setSelectedSize('')
              setSelectedBrand('')
              setSelectedWillow('')
            }}
            className="px-6 py-2 bg-olive-600 text-white rounded-lg hover:bg-olive-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing {filteredBats.length} of {bats.length} bats
        </p>
      </div>

      {/* Bats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredBats.map(bat => (
          <div key={bat.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="relative w-full h-64 rounded-t-lg overflow-hidden">
              <Image
                src={bat.image}
                alt={bat.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{bat.name}</h3>
              <p className="text-sm text-gray-600 mb-1">Brand: {bat.brand}</p>
              <p className="text-sm text-gray-600 mb-1">Size: {bat.size}</p>
              <p className="text-sm text-gray-600 mb-3">Willow: {bat.willow}</p>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-olive-600">${bat.price}</span>
                <button className="px-4 py-2 bg-olive-600 text-white rounded-lg hover:bg-olive-700 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results Message */}
      {filteredBats.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No bats found matching your filters.</p>
          <button
            onClick={() => {
              setSelectedSize('')
              setSelectedBrand('')
              setSelectedWillow('')
            }}
            className="mt-4 px-6 py-2 bg-olive-600 text-white rounded-lg hover:bg-olive-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  )
}
