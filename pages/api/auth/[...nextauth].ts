import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { prisma } from '../../../lib/prisma'
import { verifyPassword } from '../../../utils/hash'

export default NextAuth({
  session: { strategy: 'jwt' },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials) return null
        const user = await prisma.user.findUnique({ where: { email: credentials.email } })
        if (!user) return null
        const ok = await verifyPassword(credentials.password, user.password)
        if (!ok) return null
        return { id: user.id, email: user.email, name: user.name }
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
  secret: process.env.NEXTAUTH_SECRET
})