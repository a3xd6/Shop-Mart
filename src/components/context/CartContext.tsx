"use client"
import { CartResponse } from "@/interfaces"
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import toast from "react-hot-toast"

const API_BASE = "https://ecommerce.routemisr.com/api/v1"

interface CartContextType {
  cartData: CartResponse | null
  setCartData: (value: CartResponse | null) => void
  isLoading: boolean
  addToCart: (productId: string) => Promise<void>
  updateQuantity: (itemId: string, count: number) => Promise<void>
  removeItem: (itemId: string) => Promise<void>
  clearCart: () => Promise<void>
  refetchCart: () => Promise<void>
}

export const CartContext = createContext<CartContextType>({
  cartData: null,
  setCartData: () => {},
  isLoading: false,
  addToCart: async () => {},
  updateQuantity: async () => {},
  removeItem: async () => {},
  clearCart: async () => {},
  refetchCart: async () => {}
})

export default function CartContextProvider({ children }: { children: ReactNode }) {
  const [cartData, setCartData] = useState<CartResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { data: session } = useSession()
  const token = (session as { accessToken?: string })?.accessToken

  const getHeaders = () => ({
    "Content-Type": "application/json",
    token: token ?? ""
  })

  const refetchCart = useCallback(async () => {
    if (!token) return
    setIsLoading(true)
    try {
      const res = await fetch(`${API_BASE}/cart`, { headers: getHeaders() })
      const data: CartResponse = await res.json()
      setCartData(data.status === "success" ? data : null)
    } finally {
      setIsLoading(false)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const addToCart = async (productId: string) => {
    if (!token) {
      toast.error("Please login first")
      return
    }
    const res = await fetch(`${API_BASE}/cart`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ productId })
    })
    const data: CartResponse = await res.json()
    if (data.status === "success") {
      setCartData(data)
      toast.success("Added to cart!")
    } else {
      toast.error("Failed to add to cart")
    }
  }

  const updateQuantity = async (itemId: string, count: number) => {
    if (!token) return
    const res = await fetch(`${API_BASE}/cart/${itemId}`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify({ count })
    })
    const data: CartResponse = await res.json()
    if (data.status === "success") setCartData(data)
  }

  const removeItem = async (itemId: string) => {
    if (!token) return
    const res = await fetch(`${API_BASE}/cart/${itemId}`, {
      method: "DELETE",
      headers: getHeaders()
    })
    const data: CartResponse = await res.json()
    if (data.status === "success") {
      setCartData(data)
      toast.success("Item removed from cart")
    }
  }

  const clearCart = async () => {
    if (!token) return
    const res = await fetch(`${API_BASE}/cart`, {
      method: "DELETE",
      headers: getHeaders()
    })
    const data = await res.json()
    if (data.message === "success") {
      setCartData(null)
      toast.success("Cart cleared")
    }
  }

  useEffect(() => {
    if (token) refetchCart()
    else setCartData(null)
  }, [token, refetchCart])

  return (
    <CartContext.Provider value={{ cartData, setCartData, isLoading, addToCart, updateQuantity, removeItem, clearCart, refetchCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
