"use client"
import { useWishlist } from "@/components/context/WishlistContext"
import { useCart } from "@/components/context/CartContext"
import { Button } from "@/components/ui/button"
import { Heart, Loader, ShoppingCart, Trash2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import MyStarIcon from "@/components/myStarIcon/myStarIcon"

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist, isLoading } = useWishlist()
  const { addToCart } = useCart()
  const [loadingIds, setLoadingIds] = useState<Record<string, string>>({})

  async function handleAddToCart(productId: string) {
    setLoadingIds((prev) => ({ ...prev, [productId]: "cart" }))
    await addToCart(productId)
    setLoadingIds((prev) => { const n = { ...prev }; delete n[productId]; return n })
  }

  async function handleRemove(productId: string) {
    setLoadingIds((prev) => ({ ...prev, [productId]: "remove" }))
    await removeFromWishlist(productId)
    setLoadingIds((prev) => { const n = { ...prev }; delete n[productId]; return n })
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader className="w-8 h-8 animate-spin text-green-600" />
      </div>
    )
  }

  if (!wishlistItems.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-4">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center">
          <Heart className="w-10 h-10 text-red-300" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900">Your wishlist is empty</h2>
        <p className="text-gray-500">Save products you love to buy them later</p>
        <Link href="/products">
          <Button className="bg-green-600 hover:bg-green-700">Browse Products</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="py-8">
      <div className="flex items-center gap-3 mb-8">
        <Heart className="w-6 h-6 text-red-500 fill-current" />
        <h1 className="text-2xl font-bold text-gray-900">My Wishlist</h1>
        <span className="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full">
          {wishlistItems.length} items
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {wishlistItems.map((product) => (
          <div key={product._id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <Link href={`/products/${product.id}`}>
              <div className="relative h-48 bg-gray-50 flex items-center justify-center overflow-hidden">
                <Image
                  src={product.imageCover}
                  alt={product.title}
                  fill
                  className="object-contain p-2 hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <p className="text-xs text-green-600 font-medium mb-1">{product.brand.name}</p>
                <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 mb-2">
                  {product.title.split(" ", 4).join(" ")}
                </h3>
                <div className="flex items-center gap-0.5 mb-2">
                  {[...Array(5)].map((_, i) => <MyStarIcon key={i} />)}
                  <span className="text-xs text-gray-400 ml-1">({product.ratingsQuantity})</span>
                </div>
                <p className="font-bold text-gray-900">EGP {product.price.toLocaleString()}</p>
              </div>
            </Link>
            <div className="px-4 pb-4 flex gap-2">
              <Button
                onClick={() => handleAddToCart(product._id)}
                disabled={!!loadingIds[product._id]}
                className="flex-1 bg-green-600 hover:bg-green-700 text-sm"
              >
                {loadingIds[product._id] === "cart"
                  ? <Loader className="w-4 h-4 animate-spin" />
                  : <ShoppingCart className="w-4 h-4 mr-1" />}
                Add to Cart
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleRemove(product._id)}
                disabled={!!loadingIds[product._id]}
                className="text-red-500 hover:bg-red-50 border-red-200"
              >
                {loadingIds[product._id] === "remove"
                  ? <Loader className="w-4 h-4 animate-spin" />
                  : <Trash2 className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
