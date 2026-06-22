"use client"
import { useCart } from "@/components/context/CartContext"
import { Button } from "@/components/ui/button"
import { Loader, Minus, Package, Plus, ShoppingCart, Trash2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { useSession } from "next-auth/react"
import toast from "react-hot-toast"

const API_BASE = "https://ecommerce.routemisr.com/api/v1"

export default function Cart() {
  const { cartData, isLoading, updateQuantity, removeItem, clearCart } = useCart()
  const { data: session } = useSession()
  const token = (session as { accessToken?: string })?.accessToken
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [removingId, setRemovingId] = useState<string | null>(null)

  async function handleUpdate(itemId: string, count: number) {
    if (count < 1) return
    setUpdatingId(itemId)
    await updateQuantity(itemId, count)
    setUpdatingId(null)
  }

  async function handleRemove(itemId: string) {
    setRemovingId(itemId)
    await removeItem(itemId)
    setRemovingId(null)
  }

  async function handleCheckout() {
    if (!token || !cartData?.cartId) return
    setCheckoutLoading(true)
    try {
      const res = await fetch(
        `${API_BASE}/orders/checkout-session/${cartData.cartId}?url=${window.location.origin}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", token },
          body: JSON.stringify({
            shippingAddress: { details: "Cairo, Egypt", phone: "01000000000", city: "Cairo" }
          })
        }
      )
      const data = await res.json()
      if (data.status === "success" && data.session?.url) {
        window.location.href = data.session.url
      } else {
        toast.error("Checkout failed. Please try again.")
      }
    } catch {
      toast.error("Something went wrong.")
    } finally {
      setCheckoutLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader className="w-8 h-8 animate-spin text-green-600" />
      </div>
    )
  }

  if (!cartData || !cartData.data?.products?.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-4">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
          <ShoppingCart className="w-10 h-10 text-gray-400" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900">Your cart is empty</h2>
        <p className="text-gray-500">Add some products to get started</p>
        <Link href="/products">
          <Button className="bg-green-600 hover:bg-green-700">Continue Shopping</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
      <p className="text-gray-500 mb-8">{cartData.numOfCartItems} items in your cart</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-3">
          {cartData.data.products.map((item) => (
            <div key={item._id} className="flex gap-4 bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
              <Link href={`/products/${item.product.id}`} className="flex-shrink-0">
                <Image
                  src={item.product.imageCover}
                  width={90}
                  height={90}
                  alt={item.product.title}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-xl object-cover"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div className="min-w-0">
                    <Link href={`/products/${item.product.id}`}>
                      <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 hover:text-green-600 transition-colors">
                        {item.product.title.split(" ", 4).join(" ")}
                      </h3>
                    </Link>
                    <p className="text-xs text-gray-500 mt-1">
                      {item.product.brand.name} · {item.product.category.name}
                    </p>
                  </div>
                  <div className="font-bold text-gray-900 whitespace-nowrap">
                    EGP {(item.price * item.count).toLocaleString()}
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-1 border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => handleUpdate(item._id, item.count - 1)}
                      disabled={updatingId === item._id || item.count <= 1}
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 disabled:opacity-40 transition-colors"
                    >
                      {updatingId === item._id ? <Loader className="w-3 h-3 animate-spin" /> : <Minus className="w-3 h-3" />}
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.count}</span>
                    <button
                      onClick={() => handleUpdate(item._id, item.count + 1)}
                      disabled={updatingId === item._id}
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 disabled:opacity-40 transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button
                    onClick={() => handleRemove(item._id)}
                    disabled={removingId === item._id}
                    className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 transition-colors disabled:opacity-50"
                  >
                    {removingId === item._id ? <Loader className="w-3 h-3 animate-spin" /> : <Trash2 className="w-3 h-3" />}
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="flex justify-end">
            <button
              onClick={clearCart}
              className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-700 transition-colors"
            >
              <Trash2 className="w-4 h-4" /> Clear all items
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="sticky top-20">
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cartData.numOfCartItems} items)</span>
                <span className="font-medium text-gray-900">EGP {cartData.data.totalCartPrice?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-900">
                <span>Total</span>
                <span>EGP {cartData.data.totalCartPrice?.toLocaleString()}</span>
              </div>
            </div>

            <Button
              onClick={handleCheckout}
              disabled={checkoutLoading}
              className="w-full mt-6 bg-green-600 hover:bg-green-700 py-3 text-base rounded-xl"
            >
              {checkoutLoading ? <><Loader className="w-4 h-4 mr-2 animate-spin" />Processing...</> : "Checkout with Stripe"}
            </Button>

            <Link href="/products">
              <Button variant="outline" className="w-full mt-3 rounded-xl">
                <Package className="w-4 h-4 mr-2" /> Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
