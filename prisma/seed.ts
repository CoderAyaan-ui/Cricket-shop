import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  await prisma.product.createMany({
    data: [
      { title: 'Pro Cricket Bat', description: 'English Willow bat', price: 12000, brand: 'SG', color: 'Natural', material: 'Willow', size: 'M', category: 'bat' },
      { title: 'Match Ball', description: 'Leather ball', price: 800, brand: 'Kookaburra', color: 'Red', material: 'Leather', size: 'L', category: 'balls' },
      { title: 'Batting Pads', description: 'Lightweight pads', price: 4500, brand: 'SS', color: 'White', material: 'PU', size: 'L', category: 'pads' },
      { title: 'Helmet Pro', description: 'Protected helmet', price: 3500, brand: 'Shrey', color: 'Black', material: 'Fiberglass', size: 'M', category: 'helmets' },
      { title: 'Wicket Keeping Gloves', description: 'Comfort grips', price: 2500, brand: 'Kookaburra', color: 'White', material: 'Leather', size: 'M', category: 'gloves' }
    ]
  })
  console.log('Seeded sample products')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })