"use client"
import { ProductI, WishlistResponse } from "@/interfaces"
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import toast from "react-hot-toast"

const API_BASE = "https://ecommerce.routemisr.com/api/v1"

interface WishlistContextType {
  wishlistItems: ProductI[]
  wishlistIds: Set<string>
  isLoading: boolean
  addToWishlist: (productId: string) => Promise<void>
  removeFromWishlist: (productId: string) => Promise<void>
  toggleWishlist: (productId: string) => Promise<void>
  isInWishlist: (productId: string) => boolean
}

export const WishlistContext = createContext<WishlistContextType>({
  wishlistItems: [],
  wishlistIds: new Set(),
  isLoading: false,
  addToWishlist: async () => {},
  removeFromWishlist: async () => {},
  toggleWishlist: async () => {},
  isInWishlist: () => false
})

export default function WishlistContextProvider({ children }: { children: ReactNode }) {
  const [wishlistItems, setWishlistItems] = useState<ProductI[]>([])
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(new Set())
  const [isLoading, setIsLoading] = useState(false)
  const { data: session } = useSession()
  const token = (session as { accessToken?: string })?.accessToken

  const getHeaders = () => ({
    "Content-Type": "application/json",
    token: token ?? ""
  })

  const fetchWishlist = useCallback(async () => {
    if (!token) return
    setIsLoading(true)
    try {
      const res = await fetch(`${API_BASE}/wishlist`, { headers: getHeaders() })
      const data: WishlistResponse = await res.json()
      if (data.status === "success") {
        setWishlistItems(data.data)
        setWishlistIds(new Set(data.data.map((p) => p._id)))
      }
    } finally {
      setIsLoading(false)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const addToWishlist = async (productId: string) => {
    if (!token) { toast.error("Please login first"); return }
    const res = await fetch(`${API_BASE}/wishlist`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ productId })
    })
    const data = await res.json()
    if (data.status === "success") {
      await fetchWishlist()
      toast.success("Added to wishlist!")
    }
  }

  const removeFromWishlist = async (productId: string) => {
    if (!token) return
    const res = await fetch(`${API_BASE}/wishlist/${productId}`, {
      method: "DELETE",
      headers: getHeaders()
    })
    const data = await res.json()
    if (data.status === "success") {
      setWishlistItems((prev) => prev.filter((p) => p._id !== productId))
      setWishlistIds((prev) => { const next = new Set(prev); next.delete(productId); return next })
      toast.success("Removed from wishlist")
    }
  }

  const toggleWishlist = async (productId: string) => {
    if (wishlistIds.has(productId)) await removeFromWishlist(productId)
    else await addToWishlist(productId)
  }

  const isInWishlist = (productId: string) => wishlistIds.has(productId)

  useEffect(() => {
    if (token) fetchWishlist()
    else { setWishlistItems([]); setWishlistIds(new Set()) }
  }, [token, fetchWishlist])

  return (
    <WishlistContext.Provider value={{ wishlistItems, wishlistIds, isLoading, addToWishlist, removeFromWishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => useContext(WishlistContext)
