'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function handle(e: any) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const res = await fetch('/api/auth/signup-simple', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name })
      })
      const body = await res.json().catch(() => ({}))
      console.log('signup response', res.status, body)
      if (res.status === 201) {
        alert('Account created successfully! Please login.')
        router.push('/login')
      } else {
        setError(body?.error || 'Signup failed')
      }
    } catch (err: any) {
      console.error('signup error', err)
      setError(err?.message || 'Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold">Sign up</h1>
      <form onSubmit={handle} className="mt-4 flex flex-col gap-3">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" className="border px-3 py-2" />
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" type="email" className="border px-3 py-2" />
        <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" className="border px-3 py-2" />
        <button className="btn-olive" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create account'}</button>
        {error && <div className="text-sm text-red-600">{error}</div>}
      </form>
    </div>
  )
}