import { NextApiRequest, NextApiResponse } from 'next'
import { findUser } from '../../../lib/users'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).end()
  
  const { email } = req.query
  if (!email || typeof email !== 'string') {
    return res.status(400).json({ error: 'Email required' })
  }

  const user = findUser(email)
  
  res.status(200).json({ 
    exists: !!user,
    user: user ? { id: user.id, email: user.email, name: user.name } : null
  })
}
