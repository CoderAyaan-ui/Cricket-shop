import { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).end()
  const { email } = req.query
  if (!email) return res.status(400).json({ error: 'missing email' })
  const user = await prisma.user.findUnique({ where: { email: String(email) } })
  res.status(200).json({ exists: !!user })
}
