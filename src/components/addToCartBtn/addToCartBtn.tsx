"use client"
import { useCart } from "@/components/context/CartContext"
import { useWishlist } from "@/components/context/WishlistContext"
import { CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Loader, ShoppingCart } from "lucide-react"
import { useState } from "react"

export default function AddToCartBtn({ productId }: { productId: string }) {
  const [isAddingCart, setIsAddingCart] = useState(false)
  const [isTogglingWish, setIsTogglingWish] = useState(false)
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const inWishlist = isInWishlist(productId)

  async function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault()
    setIsAddingCart(true)
    await addToCart(productId)
    setIsAddingCart(false)
  }

  async function handleToggleWishlist(e: React.MouseEvent) {
    e.preventDefault()
    setIsTogglingWish(true)
    await toggleWishlist(productId)
    setIsTogglingWish(false)
  }

  return (
    <CardFooter className="gap-2 pt-0">
      <Button onClick={handleAddToCart} disabled={isAddingCart} className="grow bg-green-600 hover:bg-green-700">
        {isAddingCart ? <Loader className="w-4 h-4 animate-spin" /> : <ShoppingCart className="w-4 h-4" />}
        Add to Cart
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={handleToggleWishlist}
        disabled={isTogglingWish}
        className={inWishlist ? "text-red-500 border-red-200 hover:bg-red-50" : "hover:text-red-500"}
      >
        {isTogglingWish ? <Loader className="w-4 h-4 animate-spin" /> : <Heart className={`w-4 h-4 ${inWishlist ? "fill-current" : ""}`} />}
      </Button>
    </CardFooter>
  )
}
