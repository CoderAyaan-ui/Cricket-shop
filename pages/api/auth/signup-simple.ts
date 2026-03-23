import { NextApiRequest, NextApiResponse } from 'next'
import { createUser, findUser } from '../../../lib/users'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  
  const { email, password, name } = req.body
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' })

  // Check if user already exists
  const existingUser = findUser(email)
  if (existingUser) return res.status(409).json({ error: 'Email already registered' })

  // Create new user
  const newUser = createUser(email, password, name)
  
  console.log('User created:', { id: newUser.id, email: newUser.email, name: newUser.name })
  
  res.status(201).json({ 
    id: newUser.id, 
    email: newUser.email,
    name: newUser.name
  })
}
