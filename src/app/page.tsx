import { ProductI } from "@/interfaces"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Shield, Star, Truck, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import AddToCartBtn from "@/components/addToCartBtn/addToCartBtn"
import MyStarIcon from "@/components/myStarIcon/myStarIcon"

const API_BASE = "https://ecommerce.routemisr.com/api/v1"

async function getFeaturedProducts() {
  const res = await fetch(`${API_BASE}/products?limit=8`, { next: { revalidate: 3600 } })
  const { data } = await res.json()
  return data as ProductI[]
}

async function getCategories() {
  const res = await fetch(`${API_BASE}/categories?limit=6`, { next: { revalidate: 3600 } })
  const { data } = await res.json()
  return data as { _id: string; name: string; image: string }[]
}

export default async function Home() {
  const [products, categories] = await Promise.all([getFeaturedProducts(), getCategories()])

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-emerald-100 rounded-3xl overflow-hidden px-8 py-16 md:py-24">
        <div className="max-w-2xl relative z-10">
          <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
            New Arrivals 2024
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Discover Quality <span className="text-green-600">Products</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-lg">
            Shop the latest technology, fashion, and lifestyle products with guaranteed quality and fast shipping.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-base rounded-xl">
                Shop Now <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/categories">
              <Button variant="outline" className="px-8 py-3 text-base rounded-xl border-gray-300">
                Browse Categories
              </Button>
            </Link>
          </div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/3 hidden lg:flex items-center justify-center opacity-10">
          <div className="text-[200px]">🛒</div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Truck, title: "Free Shipping", desc: "On orders over 500 EGP" },
          { icon: Shield, title: "Secure Payment", desc: "100% secure transactions" },
          { icon: Zap, title: "Fast Delivery", desc: "2-3 business days" },
          { icon: Star, title: "Top Quality", desc: "Certified products only" }
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Icon className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="font-semibold text-sm text-gray-900">{title}</p>
              <p className="text-xs text-gray-500">{desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Categories */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
          <Link href="/categories" className="text-sm text-green-600 font-medium hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {categories.map((cat) => (
            <Link key={cat._id} href={`/categories`} className="group flex flex-col items-center gap-2 p-4 bg-white border border-gray-100 rounded-2xl hover:border-green-200 hover:shadow-md transition-all">
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-50">
                <Image src={cat.image} alt={cat.name} width={56} height={56} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-medium text-gray-700 text-center line-clamp-1">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
          <Link href="/products" className="text-sm text-green-600 font-medium hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <div key={product._id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group">
              <Link href={`/products/${product.id}`}>
                <div className="relative h-72 bg-white flex items-center justify-center overflow-hidden">
                  <Image
                    src={product.imageCover}
                    alt={product.title}
                    fill
                    className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-green-600 font-medium mb-1">{product.brand.name}</p>
                  <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 mb-2">
                    {product.title.split(" ", 4).join(" ")}
                  </h3>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <MyStarIcon key={i} />
                    ))}
                    <span className="text-xs text-gray-400">({product.ratingsQuantity})</span>
                  </div>
                  <p className="font-bold text-gray-900">EGP {product.price.toLocaleString()}</p>
                </div>
              </Link>
              <AddToCartBtn productId={product.id} />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
