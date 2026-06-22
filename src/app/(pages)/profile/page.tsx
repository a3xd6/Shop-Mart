"use client"
import { useSession } from "next-auth/react"
import { signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Heart, LogOut, Package, ShoppingCart, User } from "lucide-react"
import Link from "next/link"
import toast from "react-hot-toast"
import { useCart } from "@/components/context/CartContext"
import { useWishlist } from "@/components/context/WishlistContext"

export default function Profile() {
  const { data: session } = useSession()
  const { cartData } = useCart()
  const { wishlistItems } = useWishlist()
  const router = useRouter()

  async function handleSignOut() {
    await signOut({ redirect: false })
    toast.success("Logged out successfully")
    router.push("/login")
  }

  if (!session) return null

  const stats = [
    { icon: ShoppingCart, label: "Cart Items", value: cartData?.numOfCartItems ?? 0, href: "/cart" },
    { icon: Heart, label: "Wishlist", value: wishlistItems.length, href: "/wishlist" },
    { icon: Package, label: "Orders", value: "View", href: "/orders" }
  ]

  return (
    <div className="py-8 max-w-2xl mx-auto">
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
        {/* Header */}
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 px-8 py-10 text-white">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{session.user?.name}</h1>
              <p className="text-green-100 mt-0.5">{session.user?.email}</p>
              <span className="inline-block mt-2 bg-white/20 text-white text-xs px-3 py-1 rounded-full capitalize">
                {session.role ?? "user"}
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 divide-x divide-gray-100 border-b border-gray-100">
          {stats.map(({ icon: Icon, label, value, href }) => (
            <Link key={label} href={href} className="flex flex-col items-center py-6 hover:bg-gray-50 transition-colors">
              <Icon className="w-5 h-5 text-green-600 mb-1" />
              <span className="text-xl font-bold text-gray-900">{value}</span>
              <span className="text-xs text-gray-500 mt-0.5">{label}</span>
            </Link>
          ))}
        </div>

        {/* Quick links */}
        <div className="p-6 space-y-3">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Quick Links</h2>
          {[
            { icon: Package, label: "My Orders", href: "/orders" },
            { icon: ShoppingCart, label: "My Cart", href: "/cart" },
            { icon: Heart, label: "My Wishlist", href: "/wishlist" }
          ].map(({ icon: Icon, label, href }) => (
            <Link
              key={label}
              href={href}
              className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 hover:border-green-200 hover:bg-green-50 transition-all"
            >
              <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
                <Icon className="w-4 h-4 text-green-600" />
              </div>
              <span className="font-medium text-gray-700">{label}</span>
              <span className="ml-auto text-gray-400">→</span>
            </Link>
          ))}
        </div>

        {/* Logout */}
        <div className="px-6 pb-6">
          <Button
            onClick={handleSignOut}
            variant="outline"
            className="w-full text-red-500 border-red-200 hover:bg-red-50 hover:text-red-600 rounded-xl py-3"
          >
            <LogOut className="w-4 h-4 mr-2" /> Sign Out
          </Button>
        </div>
      </div>
    </div>
  )
}
