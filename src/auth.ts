import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

const API_BASE = "https://ecommerce.routemisr.com/api/v1"

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null
        try {
          const res = await fetch(`${API_BASE}/auth/signin`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password
            })
          })
          const data = await res.json()
          if (data.message === "success" && data.token) {
            return {
              id: data.user._id || data.user.email,
              name: data.user.name,
              email: data.user.email,
              role: data.user.role,
              token: data.token
            }
          }
          return null
        } catch {
          return null
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = (user as { token: string }).token
        token.role = (user as { role: string }).role
      }
      return token
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken as string
      session.role = token.role as string
      return session
    }
  },
  pages: {
    signIn: "/login"
  },
  session: {
    strategy: "jwt"
  }
})
