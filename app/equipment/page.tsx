'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function EquipmentPage() {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedSize, setSelectedSize] = useState('')

  const categories = [
    { value: 'Pads', label: 'Batting Pads' },
    { value: 'Gloves', label: 'Batting Gloves' },
    { value: 'Helmets', label: 'Helmets' },
    { value: 'ThighPads', label: 'Thigh Pads' },
    { value: 'Abdominal', label: 'Abdominal Guards' },
    { value: 'ChestGuards', label: 'Chest Guards' },
    { value: 'ArmGuards', label: 'Arm Guards' }
  ]
  
  const brands = ['Kookaburra', 'Gray-Nicolls', 'Gunn & Moore', 'SS', 'CA', 'MRF', 'Adidas', 'Puma']
  
  const sizes = [
    { value: 'Junior', label: 'Junior' },
    { value: 'Youth', label: 'Youth' },
    { value: 'Senior', label: 'Senior' },
    { value: 'XL', label: 'Extra Large' }
  ]

  // Sample equipment products - only include items with specific images
  const equipment = [
    {
      id: 1,
      name: 'Kookaburra Pro 500 Pads',
      brand: 'Kookaburra',
      category: 'Pads',
      size: 'Senior',
      price: 199.99,
      image: '/images/Kookabura pads.jpg'
    },
    {
      id: 2,
      name: 'Gray-Nicolls Legend Gloves',
      brand: 'Gray-Nicolls',
      category: 'Gloves',
      size: 'Senior',
      price: 149.99,
      image: '/images/Gray niccolls legend gloves.jpg'
    },
    {
      id: 3,
      name: 'Gunn & Moore Helmet',
      brand: 'Gunn & Moore',
      category: 'Helmets',
      size: 'Senior',
      price: 179.99,
      image: '/images/Gun and Moore helmet.jpg'
    },
    {
      id: 4,
      name: 'Kookaburra Junior Pads',
      brand: 'Kookaburra',
      category: 'Pads',
      size: 'Junior',
      price: 79.99,
      image: '/images/Kookabura junior pads.jpg'
    },
    {
      id: 5,
      name: 'MRF Thigh Pads',
      brand: 'MRF',
      category: 'ThighPads',
      size: 'Senior',
      price: 49.99,
      image: '/images/MRF thigh pads.jpg'
    },
    {
      id: 6,
      name: 'Puma Arm Guards',
      brand: 'Puma',
      category: 'ArmGuards',
      size: 'Senior',
      price: 39.99,
      image: '/images/Puma arm guard.jpg'
    }
  ]

  const filteredEquipment = equipment.filter(item => {
    return (
      (!selectedCategory || item.category === selectedCategory) &&
      (!selectedBrand || item.brand === selectedBrand) &&
      (!selectedSize || item.size === selectedSize)
    )
  })

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-olive-700 mb-8">Cricket Equipment</h1>
      
      {/* Filtering Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Filter Options</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Equipment Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-olive-500 focus:border-olive-500"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category.value} value={category.value}>{category.label}</option>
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
        </div>

        {/* Clear Filters Button */}
        <div className="mt-6">
          <button
            onClick={() => {
              setSelectedCategory('')
              setSelectedBrand('')
              setSelectedSize('')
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
          Showing {filteredEquipment.length} of {equipment.length} items
        </p>
      </div>

      {/* Equipment Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredEquipment.map(item => (
          <div key={item.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="relative w-full h-64 rounded-t-lg overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.name}</h3>
              <p className="text-sm text-gray-600 mb-1">Brand: {item.brand}</p>
              <p className="text-sm text-gray-600 mb-1">Category: {categories.find(c => c.value === item.category)?.label}</p>
              <p className="text-sm text-gray-600 mb-3">Size: {item.size}</p>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-olive-600">${item.price}</span>
                <button className="px-4 py-2 bg-olive-600 text-white rounded-lg hover:bg-olive-700 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results Message */}
      {filteredEquipment.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No equipment found matching your filters.</p>
          <button
            onClick={() => {
              setSelectedCategory('')
              setSelectedBrand('')
              setSelectedSize('')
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
