import { ProductI } from "@/interfaces"
import Image from "next/image"
import Link from "next/link"
import AddToCartBtn from "@/components/addToCartBtn/addToCartBtn"
import MyStarIcon from "@/components/myStarIcon/myStarIcon"

const API_BASE = "https://ecommerce.routemisr.com/api/v1"

interface SearchParams {
  category?: string
  brand?: string
}

async function getProducts(searchParams: SearchParams) {
  const params = new URLSearchParams()
  if (searchParams.category) params.set("category", searchParams.category)
  if (searchParams.brand) params.set("brand", searchParams.brand)

  const url = `${API_BASE}/products${params.toString() ? `?${params.toString()}` : ""}`
  const res = await fetch(url, { next: { revalidate: 1800 } })
  const json = await res.json()
  return json.data as ProductI[]
}

async function getCategoryName(id: string) {
  const res = await fetch(`${API_BASE}/categories/${id}`, { next: { revalidate: 3600 } })
  const json = await res.json()
  return json.data?.name as string | undefined
}

async function getBrandName(id: string) {
  const res = await fetch(`${API_BASE}/brands/${id}`, { next: { revalidate: 3600 } })
  const json = await res.json()
  return json.data?.name as string | undefined
}

export default async function Products({
  searchParams
}: {
  searchParams: Promise<SearchParams>
}) {
  const { category, brand } = await searchParams
  const products = await getProducts({ category, brand })

  let pageTitle = "All Products"
  if (category) {
    const name = await getCategoryName(category)
    if (name) pageTitle = name
  } else if (brand) {
    const name = await getBrandName(brand)
    if (name) pageTitle = name
  }

  return (
    <div className="py-8">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
          <Link href="/" className="hover:text-green-600 transition-colors">Home</Link>
          <span>/</span>
          {(category || brand) ? (
            <>
              <Link href="/products" className="hover:text-green-600 transition-colors">All Products</Link>
              <span>/</span>
              <span className="text-gray-900">{pageTitle}</span>
            </>
          ) : (
            <span className="text-gray-900">All Products</span>
          )}
        </div>
        <h1 className="text-2xl font-bold text-gray-900">{pageTitle}</h1>
        <p className="text-gray-500 mt-1">{products?.length ?? 0} products found</p>
      </div>

      {!products?.length ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-xl font-medium">No products found</p>
          <Link href="/products" className="mt-4 inline-block text-green-600 hover:underline">
            View all products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group flex flex-col"
            >
              <Link href={`/products/${product.id}`}>
                <div className="relative h-72 bg-white flex items-center justify-center overflow-hidden">
                  <Image
                    src={product.imageCover}
                    alt={product.title}
                    fill
                    className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 pb-2">
                  <p className="text-xs text-green-600 font-medium mb-1">{product.brand.name}</p>
                  <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 mb-1">
                    {product.title.split(" ", 4).join(" ")}
                  </h3>
                  <p className="text-xs text-gray-400 mb-2">{product.category.name}</p>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => <MyStarIcon key={i} />)}
                    <span className="text-xs text-gray-400">({product.ratingsQuantity})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-gray-900">EGP {product.price.toLocaleString()}</p>
                    {product.priceAfterDiscount && (
                      <p className="text-xs text-gray-400 line-through">EGP {product.priceAfterDiscount}</p>
                    )}
                  </div>
                </div>
              </Link>
              <div className="mt-auto">
                <AddToCartBtn productId={product.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
