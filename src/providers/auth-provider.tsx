import type { User } from '@/types'
import { api } from '@convex/_generated/api'
import { useConvex, useConvexAuth } from 'convex/react'
import { createContext, useContext, useEffect, useState } from 'react'

export type AuthContextType = {
  user: User | null
  setUser: (user: User | null) => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const convex = useConvex()
  const convexAuth = useConvexAuth()

  useEffect(() => {
    const init = async () => {
      try {
        if(convexAuth.isLoading) return
        const currentUser = await convex.query(api.users.me)
        setUser(currentUser)
        setLoading(false)
      } catch (error) {
        console.error(error)
        setLoading(false)
      }
    }

    init()
  }, [convexAuth.isLoading])

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
