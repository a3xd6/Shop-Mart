import { Brand } from "./brand"
import { Category } from "./category"
import { Subcategory } from "./subcategory"

export interface ProductI {
  sold: number
  images: string[]
  subcategory: Subcategory[]
  ratingsQuantity: number
  _id: string
  title: string
  slug: string
  description: string
  quantity: number
  price: number
  imageCover: string
  category: Category
  brand: Brand
  ratingsAverage: number
  priceAfterDiscount?: number
  availableColors?: string[]
  createdAt: string
  updatedAt: string
  id: string
}

