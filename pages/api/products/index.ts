import { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req
  if (method === 'GET') {
    const { id, category, brand, color, material, size, q, sort } = req.query

    if (id) {
      const product = await prisma.product.findUnique({ where: { id: String(id) } })
      return res.status(200).json(product)
    }

    const filters: any = {}
    if (category) filters.category = category
    if (brand) filters.brand = brand
    if (color) filters.color = color
    if (material) filters.material = material
    if (size) filters.size = size
    if (q) filters.OR = [
      { title: { contains: String(q), mode: 'insensitive' } },
      { description: { contains: String(q), mode: 'insensitive' } }
    ]

    const orderBy: any = {}
    if (sort === 'price_asc') orderBy.price = 'asc'
    else if (sort === 'price_desc') orderBy.price = 'desc'

    const products = await prisma.product.findMany({ where: filters, orderBy: orderBy.price ? orderBy : undefined })
    return res.status(200).json(products)
  }
  res.status(405).end()
}