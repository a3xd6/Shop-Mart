import { Params } from "next/dist/server/request/params"
import { ProductI } from "@/interfaces"
import Image from "next/image"
import ProductSlider from "@/components/productSlider/productSlider"
import AddToCartBtn from "@/components/addToCartBtn/addToCartBtn"
import MyStarIcon from "@/components/myStarIcon/myStarIcon"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

const API_BASE = "https://ecommerce.routemisr.com/api/v1"

export default async function ProductDetails({ params }: { params: Params }) {
  const { productId } = await params
  const res = await fetch(`${API_BASE}/products/${productId}`, { next: { revalidate: 3600 } })
  const { data: product }: { data: ProductI } = await res.json()

  // Related products by category
  const relRes = await fetch(`${API_BASE}/products?category=${product.category._id}&limit=4`, { next: { revalidate: 3600 } })
  const { data: related }: { data: ProductI[] } = await relRes.json()
  const relatedProducts = related.filter((p) => p._id !== product._id).slice(0, 4)

  return (
    <div className="py-8">
      <Link href="/products" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>

      {/* Product Detail Card */}
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Images */}
          <div className="bg-gray-50 p-6 flex items-center justify-center min-h-80">
            <ProductSlider images={product.images} altContent={product.title} />
          </div>

          {/* Info */}
          <div className="p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                  {product.brand.name}
                </span>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                  {product.category.name}
                </span>
              </div>

              <h1 className="text-2xl font-bold text-gray-900 mb-4">{product.title}</h1>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => <MyStarIcon key={i} />)}
                </div>
                <span className="text-sm text-gray-500">{product.ratingsAverage} ({product.ratingsQuantity} reviews)</span>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">{product.description}</p>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-extrabold text-gray-900">EGP {product.price.toLocaleString()}</span>
                {product.priceAfterDiscount && (
                  <span className="text-lg text-gray-400 line-through">EGP {product.price}</span>
                )}
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-500 mb-8">
                <span className={`flex items-center gap-1 ${product.quantity > 0 ? "text-green-600" : "text-red-500"}`}>
                  <span className={`w-2 h-2 rounded-full ${product.quantity > 0 ? "bg-green-500" : "bg-red-500"}`} />
                  {product.quantity > 0 ? `${product.quantity} in stock` : "Out of stock"}
                </span>
                <span>· {product.sold} sold</span>
              </div>
            </div>

            <div className="max-w-xs">
              <AddToCartBtn productId={product.id} />
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <div key={p._id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-shadow group">
                <Link href={`/products/${p.id}`}>
                  <div className="relative h-40 bg-gray-50 flex items-center justify-center overflow-hidden">
                    <Image src={p.imageCover} alt={p.title} fill className="object-contain p-2 group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-green-600 font-medium mb-1">{p.brand.name}</p>
                    <h3 className="text-xs font-semibold text-gray-900 line-clamp-2 mb-1">
                      {p.title.split(" ", 3).join(" ")}
                    </h3>
                    <p className="font-bold text-sm text-gray-900">EGP {p.price.toLocaleString()}</p>
                  </div>
                </Link>
                <AddToCartBtn productId={p.id} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
