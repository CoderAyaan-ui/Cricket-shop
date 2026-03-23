import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { verifyUser } from '../../../../lib/users'

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: 'jwt' },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        console.log('Login attempt:', { email: credentials?.email })
        
        if (!credentials?.email || !credentials?.password) {
          console.log('Missing credentials')
          return null
        }
        
        // Find and verify user in our simple storage
        const user = verifyUser(credentials.email, credentials.password)
        console.log('User found:', !!user, user?.email)
        
        if (!user) {
          console.log('Authentication failed')
          return null
        }
        
        console.log('Authentication successful')
        return { 
          id: user.id, 
          email: user.email, 
          name: user.name 
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }: any) {
      if (user?.id) token.id = user.id
      return token
    },
    async session({ session, token }: any) {
      if (token?.id) (session as any).user.id = token.id
      return session
    }
  },
  secret: process.env.NEXTAUTH_SECRET || 'fallback-secret-for-testing'
})

// Export handlers for Next.js App Router
export const GET = handlers.GET
export const POST = handlers.POST
