'use client'
import { signIn } from 'next-auth/react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  async function handle(e: any) {
    e.preventDefault()

    // Direct authentication without existence check
    const res = await signIn('credentials', { 
      email, 
      password,
      redirect: false 
    })
    
    if (res?.ok) {
      alert('Login successful!')
      router.push('/')
    }
    else {
      alert('Login failed — check credentials or sign up first')
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold">Login</h1>
      <form onSubmit={handle} className="mt-4 flex flex-col gap-3">
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="border px-3 py-2" />
        <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" className="border px-3 py-2" />
        <button className="btn-olive" type="submit">Login</button>
        <a href="/signup" className="text-sm text-gray-700">Don’t have an account? Sign up</a>
      </form>
    </div>
  )
}