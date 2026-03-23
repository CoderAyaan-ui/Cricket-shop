'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function BallsPage() {
  const [selectedType, setSelectedType] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedWeight, setSelectedWeight] = useState('')

  const types = [
    { value: 'Leather', label: 'Leather (Match)' },
    { value: 'Tennis', label: 'Tennis Ball' },
    { value: 'Synthetic', label: 'Synthetic/Training' },
    { value: 'Windball', label: 'Windball' }
  ]
  
  const brands = ['Kookaburra', 'Gray-Nicolls', 'Gunn & Moore', 'SS', 'CA', 'MRF', 'Duke']
  
  const weights = [
    { value: '142g', label: '142g (Men\'s)' },
    { value: '140g', label: '140g (Women\'s)' },
    { value: '133g', label: '133g (Junior)' },
    { value: '156g', label: '156g (Senior)' }
  ]

  // Sample ball products - only include balls with specific images
  const balls = [
    {
      id: 1,
      name: 'Kookaburra Turf',
      brand: 'Kookaburra',
      type: 'Leather',
      weight: '142g',
      price: 149.99,
      image: '/images/Kookabura Turf.jpg'
    },
    {
      id: 2,
      name: 'Duke County',
      brand: 'Duke',
      type: 'Leather',
      weight: '156g',
      price: 179.99,
      image: '/images/Duke County.jpg'
    },
    {
      id: 3,
      name: 'Gray-Nicolls Tennis',
      brand: 'Gray-Nicolls',
      type: 'Tennis',
      weight: '56g',
      price: 4.99,
      image: '/images/Gray niccolls tennis.jpg'
    },
    {
      id: 4,
      name: 'SS Test Special',
      brand: 'SS',
      type: 'Leather',
      weight: '142g',
      price: 124.99,
      image: '/images/SS test special.jpg'
    },
    {
      id: 5,
      name: 'CA Windball',
      brand: 'CA',
      type: 'Windball',
      weight: '90g',
      price: 8.99,
      image: '/images/CA windball.webp'
    },
    {
      id: 6,
      name: 'Gray-Nicolls Indoor',
      brand: 'Gray-Nicolls',
      type: 'Synthetic',
      weight: '133g',
      price: 19.99,
      image: '/images/Gray niccols indoor.jpg'
    }
  ]

  const filteredBalls = balls.filter(ball => {
    return (
      (!selectedType || ball.type === selectedType) &&
      (!selectedBrand || ball.brand === selectedBrand) &&
      (!selectedWeight || ball.weight === selectedWeight)
    )
  })

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-olive-700 mb-8">Cricket Balls</h1>
      
      {/* Filtering Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Filter Options</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Type Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ball Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-olive-500 focus:border-olive-500"
            >
              <option value="">All Types</option>
              {types.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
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

          {/* Weight Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Weight
            </label>
            <select
              value={selectedWeight}
              onChange={(e) => setSelectedWeight(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-olive-500 focus:border-olive-500"
            >
              <option value="">All Weights</option>
              {weights.map(weight => (
                <option key={weight.value} value={weight.value}>{weight.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Clear Filters Button */}
        <div className="mt-6">
          <button
            onClick={() => {
              setSelectedType('')
              setSelectedBrand('')
              setSelectedWeight('')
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
          Showing {filteredBalls.length} of {balls.length} balls
        </p>
      </div>

      {/* Balls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredBalls.map(ball => (
          <div key={ball.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="relative w-full h-64 rounded-t-lg overflow-hidden">
              <Image
                src={ball.image}
                alt={ball.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{ball.name}</h3>
              <p className="text-sm text-gray-600 mb-1">Brand: {ball.brand}</p>
              <p className="text-sm text-gray-600 mb-1">Type: {ball.type}</p>
              <p className="text-sm text-gray-600 mb-3">Weight: {ball.weight}</p>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-olive-600">${ball.price}</span>
                <button className="px-4 py-2 bg-olive-600 text-white rounded-lg hover:bg-olive-700 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results Message */}
      {filteredBalls.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No balls found matching your filters.</p>
          <button
            onClick={() => {
              setSelectedType('')
              setSelectedBrand('')
              setSelectedWeight('')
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
