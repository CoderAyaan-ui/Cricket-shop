'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

export default function SearchPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [loading, setLoading] = useState(false)

  // All products from all categories
  const allProducts = [
    // Bats
    {
      id: 'bat-1',
      name: 'Kookaburra Kahuna',
      brand: 'Kookaburra',
      category: 'Bats',
      size: 'SH',
      willow: 'English Willow',
      price: 299.99,
      image: '/images/2A15130-KahunaProPlayersCricketBat-4_1600x.webp'
    },
    {
      id: 'bat-2',
      name: 'Gray-Nicolls Legend',
      brand: 'Gray-Nicolls',
      category: 'Bats',
      size: 'SH',
      willow: 'English Willow',
      price: 399.99,
      image: '/images/Gray niccolls legend.jpg'
    },
    {
      id: 'bat-3',
      name: 'Gunn & Moore Original',
      brand: 'Gunn & Moore',
      category: 'Bats',
      size: 'LH',
      willow: 'Kashmir Willow',
      price: 199.99,
      image: '/images/Gun and Moore.jpg'
    },
    {
      id: 'bat-4',
      name: 'SS Ton',
      brand: 'SS',
      category: 'Bats',
      size: 'SH',
      willow: 'English Willow',
      price: 249.99,
      image: '/images/SS ton.jpg'
    },
    {
      id: 'bat-5',
      name: 'CA Power Plus',
      brand: 'CA',
      category: 'Bats',
      size: 'H',
      willow: 'English Willow',
      price: 179.99,
      image: '/images/CA power plus.jpg'
    },
    {
      id: 'bat-6',
      name: 'MRF Genius',
      brand: 'MRF',
      category: 'Bats',
      size: 'SH',
      willow: 'English Willow',
      price: 349.99,
      image: '/images/MRF genius.jpg'
    },
    // Balls
    {
      id: 'ball-1',
      name: 'Kookaburra Turf',
      brand: 'Kookaburra',
      category: 'Balls',
      type: 'Leather',
      weight: '142g',
      price: 149.99,
      image: '/images/Kookabura Turf.jpg'
    },
    {
      id: 'ball-2',
      name: 'Duke County',
      brand: 'Duke',
      category: 'Balls',
      type: 'Leather',
      weight: '156g',
      price: 179.99,
      image: '/images/Duke County.jpg'
    },
    {
      id: 'ball-3',
      name: 'Gray-Nicolls Tennis',
      brand: 'Gray-Nicolls',
      category: 'Balls',
      type: 'Tennis',
      weight: '56g',
      price: 4.99,
      image: '/images/Gray niccolls tennis.jpg'
    },
    {
      id: 'ball-4',
      name: 'SS Test Special',
      brand: 'SS',
      category: 'Balls',
      type: 'Leather',
      weight: '142g',
      price: 124.99,
      image: '/images/SS test special.jpg'
    },
    {
      id: 'ball-5',
      name: 'CA Windball',
      brand: 'CA',
      category: 'Balls',
      type: 'Windball',
      weight: '90g',
      price: 8.99,
      image: '/images/CA windball.webp'
    },
    {
      id: 'ball-6',
      name: 'Gray-Nicolls Indoor',
      brand: 'Gray-Nicolls',
      category: 'Balls',
      type: 'Synthetic',
      weight: '133g',
      price: 19.99,
      image: '/images/Gray niccols indoor.jpg'
    },
    // Equipment
    {
      id: 'eq-1',
      name: 'Kookaburra Pro 500 Pads',
      brand: 'Kookaburra',
      category: 'Equipment',
      type: 'Pads',
      size: 'Senior',
      price: 199.99,
      image: '/images/Kookabura pads.jpg'
    },
    {
      id: 'eq-2',
      name: 'Gray-Nicolls Legend Gloves',
      brand: 'Gray-Nicolls',
      category: 'Equipment',
      type: 'Gloves',
      size: 'Senior',
      price: 149.99,
      image: '/images/Gray niccolls legend gloves.jpg'
    },
    {
      id: 'eq-3',
      name: 'Gunn & Moore Helmet',
      brand: 'Gunn & Moore',
      category: 'Equipment',
      type: 'Helmets',
      size: 'Senior',
      price: 179.99,
      image: '/images/Gun and Moore helmet.jpg'
    },
    {
      id: 'eq-4',
      name: 'Kookaburra Junior Pads',
      brand: 'Kookaburra',
      category: 'Equipment',
      type: 'Pads',
      size: 'Junior',
      price: 79.99,
      image: '/images/Kookabura junior pads.jpg'
    },
    {
      id: 'eq-5',
      name: 'MRF Thigh Pads',
      brand: 'MRF',
      category: 'Equipment',
      type: 'ThighPads',
      size: 'Senior',
      price: 49.99,
      image: '/images/MRF thigh pads.jpg'
    },
    {
      id: 'eq-6',
      name: 'Puma Arm Guards',
      brand: 'Puma',
      category: 'Equipment',
      type: 'ArmGuards',
      size: 'Senior',
      price: 39.99,
      image: '/images/Puma arm guard.jpg'
    }
  ]

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get('q')
    if (query) {
      setSearchQuery(query)
      performSearch(query)
    }
  }, [])

  const performSearch = (query) => {
    setLoading(true)
    const results = allProducts.filter(product => 
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.brand.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    )
    setSearchResults(results)
    setLoading(false)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    const query = e.target.searchQuery.value.trim()
    if (query) {
      setSearchQuery(query)
      router.push(`/search?q=${encodeURIComponent(query)}`)
      performSearch(query)
    }
  }

  const getProductDetails = (product) => {
    switch (product.category) {
      case 'Bats':
        return `Size: ${product.size}, Willow: ${product.willow}`
      case 'Balls':
        return `Type: ${product.type}, Weight: ${product.weight}`
      case 'Equipment':
        return `Type: ${product.type}, Size: ${product.size}`
      default:
        return ''
    }
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-olive-700 mb-8">Search Results</h1>
      
      {/* Search Form */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-4">
          <input
            type="text"
            name="searchQuery"
            defaultValue={searchQuery}
            placeholder="Search for products..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-olive-500 focus:border-olive-500"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-olive-600 text-white rounded-lg hover:bg-olive-700 transition-colors"
          >
            Search
          </button>
        </div>
      </form>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-8">
          <p className="text-gray-600">Searching...</p>
        </div>
      )}

      {/* Search Results */}
      {!loading && searchQuery && (
        <div>
          <p className="text-gray-600 mb-6">
            {searchResults.length} results found for "{searchQuery}"
          </p>
          
          {searchResults.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {searchResults.map(product => (
                <div key={product.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <div className="relative w-full h-64 rounded-t-lg overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-1">Brand: {product.brand}</p>
                    <p className="text-sm text-gray-600 mb-1">Category: {product.category}</p>
                    <p className="text-sm text-gray-600 mb-3">{getProductDetails(product)}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-olive-600">${product.price}</span>
                      <button className="px-4 py-2 bg-olive-600 text-white rounded-lg hover:bg-olive-700 transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No products found for "{searchQuery}"</p>
              <p className="text-gray-400 mt-2">Try searching for bats, balls, or equipment by brand or name</p>
            </div>
          )}
        </div>
      )}

      {/* No Search Query */}
      {!searchQuery && !loading && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Enter a search term to find products</p>
          <p className="text-gray-400 mt-2">Search by product name, brand, or category (bats, balls, equipment)</p>
        </div>
      )}
    </div>
  )
}
