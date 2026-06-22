import { BrandI } from "@/interfaces"
import Image from "next/image"
import Link from "next/link"

const API_BASE = "https://ecommerce.routemisr.com/api/v1"

export default async function Brands() {
  const res = await fetch(`${API_BASE}/brands`, { next: { revalidate: 3600 } })
  const { data: brands }: { data: BrandI[] } = await res.json()

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">All Brands</h1>
        <p className="text-gray-500 mt-1">{brands.length} brands available</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {brands.map((brand) => (
          <Link
            key={brand._id}
            href={`/products?brand=${brand._id}`}
            className="group flex flex-col items-center bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-green-300 hover:shadow-md transition-all"
          >
            <div className="relative w-full aspect-square bg-white">
              <Image
                src={brand.image}
                alt={brand.name}
                fill
                className="object-contain p-6 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="w-full px-4 py-3 border-t border-gray-100 text-center">
              <span className="text-sm font-semibold text-gray-700 group-hover:text-green-600 transition-colors">
                {brand.name}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
