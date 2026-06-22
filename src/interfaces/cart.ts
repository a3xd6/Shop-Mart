import { ProductI } from "./product"

export interface CartResponse {
  status: string
  message?:string
  numOfCartItems: number
  cartId: string
  data: Data
}

export interface Data {
  _id: string
  cartOwner: string
  products: ItemOfCart[]
  createdAt: string
  updatedAt: string
  __v: number
  totalCartPrice: number
}

export interface ItemOfCart {
  count: number
  _id: string
  product: ProductI
  price: number
}

