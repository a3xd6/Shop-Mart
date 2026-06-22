import { Category } from "@/interfaces"
import Image from "next/image"
import Link from "next/link"

const API_BASE = "https://ecommerce.routemisr.com/api/v1"

export default async function Categories() {
  const res = await fetch(`${API_BASE}/categories`, { next: { revalidate: 3600 } })
  const { data: categories }: { data: (Category & { image: string })[] } = await res.json()

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">All Categories</h1>
        <p className="text-gray-500 mt-1">Browse by category</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {categories.map((cat) => (
          <Link
            key={cat._id}
            href={`/products?category=${cat._id}`}
            className="group relative overflow-hidden rounded-2xl aspect-square bg-gray-100 hover:shadow-lg transition-shadow"
          >
            <Image
              src={cat.image}
              alt={cat.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white font-bold text-sm">{cat.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
