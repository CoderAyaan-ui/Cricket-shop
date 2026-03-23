// Simple in-memory user storage for testing
// In production, this would be replaced with a proper database
export interface User {
  id: string
  email: string
  password: string
  name: string
  createdAt: Date
}

export const users: User[] = []

export function createUser(email: string, password: string, name?: string): User {
  const user: User = {
    id: Date.now().toString(),
    email,
    password, // Note: In production, always hash passwords
    name: name || email.split('@')[0],
    createdAt: new Date()
  }
  users.push(user)
  console.log('User created:', { id: user.id, email: user.email, name: user.name })
  console.log('Total users:', users.length)
  return user
}

export function findUser(email: string): User | undefined {
  const user = users.find(u => u.email === email)
  console.log('Looking for user:', email, 'Found:', !!user)
  return user
}

export function verifyUser(email: string, password: string): User | undefined {
  const user = findUser(email)
  console.log('Verifying user:', email, 'User exists:', !!user)
  if (user && user.password === password) {
    console.log('Password match - authentication successful')
    return user
  }
  console.log('Password mismatch or user not found')
  return undefined
}
