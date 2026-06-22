"use client"
import { useSession } from "next-auth/react"
import { useEffect, useState } from "react"
import { OrderI } from "@/interfaces"
import { Button } from "@/components/ui/button"
import { CheckCircle, Clock, Loader, Package, XCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const API_BASE = "https://ecommerce.routemisr.com/api/v1"

export default function Orders() {
  const { data: session } = useSession()
  const token = (session as { accessToken?: string })?.accessToken
  const [orders, setOrders] = useState<OrderI[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchOrders() {
      if (!token) return
      try {
        // Get user orders - API uses userId from token
        const res = await fetch(`${API_BASE}/orders/user/${session?.user?.email}`, {
          headers: { token }
        })
        const data = await res.json()
        if (Array.isArray(data)) setOrders(data)
        else if (data.data && Array.isArray(data.data)) setOrders(data.data)
      } catch {
        // ignore
      } finally {
        setIsLoading(false)
      }
    }
    fetchOrders()
  }, [token, session])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader className="w-8 h-8 animate-spin text-green-600" />
      </div>
    )
  }

  if (!orders.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-4">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
          <Package className="w-10 h-10 text-gray-400" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900">No orders yet</h2>
        <p className="text-gray-500">Your order history will appear here</p>
        <Link href="/products">
          <Button className="bg-green-600 hover:bg-green-700">Start Shopping</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">My Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
            {/* Order Header */}
            <div className="flex flex-wrap items-center gap-4 px-6 py-4 border-b border-gray-50 bg-gray-50/50">
              <div>
                <p className="text-xs text-gray-500">Order ID</p>
                <p className="text-sm font-mono font-medium text-gray-700">#{order._id.slice(-8).toUpperCase()}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Date</p>
                <p className="text-sm font-medium text-gray-700">
                  {new Date(order.createdAt).toLocaleDateString("en-EG", { day: "numeric", month: "short", year: "numeric" })}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Total</p>
                <p className="text-sm font-bold text-gray-900">EGP {order.totalOrderPrice?.toLocaleString()}</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                {order.isPaid ? (
                  <span className="flex items-center gap-1 text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
                    <CheckCircle className="w-3 h-3" /> Paid
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-medium">
                    <Clock className="w-3 h-3" /> Pending
                  </span>
                )}
                {order.isDelivered ? (
                  <span className="flex items-center gap-1 text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
                    <CheckCircle className="w-3 h-3" /> Delivered
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-medium">
                    <XCircle className="w-3 h-3" /> Not Delivered
                  </span>
                )}
              </div>
            </div>

            {/* Order Items */}
            <div className="p-6 space-y-3">
              {order.cartItems?.map((item) => (
                <div key={item._id} className="flex items-center gap-3">
                  <Image
                    src={item.product.imageCover}
                    alt={item.product.title}
                    width={50}
                    height={50}
                    className="w-12 h-12 rounded-lg object-cover bg-gray-50"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {item.product.title.split(" ", 4).join(" ")}
                    </p>
                    <p className="text-xs text-gray-500">Qty: {item.count} × EGP {item.price}</p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900 whitespace-nowrap">
                    EGP {(item.price * item.count).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
