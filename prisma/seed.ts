import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // Clear existing products
  await prisma.product.deleteMany({})

  await prisma.product.createMany({
    data: [
      // Bats
      { title: 'Pro Cricket Bat (English Willow)', description: 'English Willow bat - Lightweight pick', price: 12000, brand: 'SS', color: 'Natural', material: 'Willow', size: 'M', category: 'bat', image: 'https://picsum.photos/seed/bat1/400/300' },
      { title: 'Pro Cricket Bat (Premium)', description: 'High-grade willow for professionals', price: 15000, brand: 'SG', color: 'Natural', material: 'Willow', size: 'L', category: 'bat', image: 'https://picsum.photos/seed/bat2/400/300' },
      { title: 'Junior Cricket Bat', description: 'Perfect for juniors and training', price: 5000, brand: 'Kookaburra', color: 'Natural', material: 'Willow', size: 'S', category: 'bat', image: 'https://picsum.photos/seed/bat3/400/300' },
      { title: 'Power Hitter Bat', description: 'Designed for aggressive batting', price: 18000, brand: 'Gray Nicolls', color: 'Natural', material: 'Willow', size: 'L', category: 'bat', image: 'https://picsum.photos/seed/bat4/400/300' },
      { title: 'Training Bat', description: 'Ideal for practice sessions', price: 4500, brand: 'Slazenger', color: 'Natural', material: 'Kashmir Willow', size: 'M', category: 'bat', image: 'https://picsum.photos/seed/bat5/400/300' },
      { title: 'Youth Cricket Bat', description: 'Lightweight for young players', price: 3500, brand: 'MRF', color: 'Natural', material: 'Kashmir Willow', size: 'XS', category: 'bat', image: 'https://picsum.photos/seed/bat6/400/300' },
      { title: 'Elite Pro Bat', description: 'Tournament grade bat', price: 25000, brand: 'Newbery', color: 'Natural', material: 'English Willow', size: 'XL', category: 'bat', image: 'https://picsum.photos/seed/bat7/400/300' },
      { title: 'Lightweight Performance Bat', description: 'Balanced for all-rounders', price: 8000, brand: 'Mongoose', color: 'Natural', material: 'Willow', size: 'M', category: 'bat', image: 'https://picsum.photos/seed/bat8/400/300' },
      
      // Other categories
      { title: 'Match Ball', description: 'Leather ball', price: 800, brand: 'Kookaburra', color: 'Red', material: 'Leather', size: 'L', category: 'balls', image: 'https://picsum.photos/seed/ball1/400/300' },
      { title: 'Batting Pads', description: 'Lightweight pads', price: 4500, brand: 'SS', color: 'White', material: 'PU', size: 'L', category: 'pads', image: 'https://picsum.photos/seed/pads1/400/300' },
      { title: 'Helmet Pro', description: 'Protected helmet', price: 3500, brand: 'Shrey', color: 'Black', material: 'Fiberglass', size: 'M', category: 'helmets', image: 'https://picsum.photos/seed/helmet1/400/300' },
      { title: 'Wicket Keeping Gloves', description: 'Comfort grips', price: 2500, brand: 'Kookaburra', color: 'White', material: 'Leather', size: 'M', category: 'gloves', image: 'https://picsum.photos/seed/gloves1/400/300' }
    ]
  })
  console.log('Seeded sample products with 8 bats and variety in other categories')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })