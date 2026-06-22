export interface OrderI {
  _id: string
  user: string
  cartItems: OrderItem[]
  shippingAddress: {
    details: string
    phone: string
    city: string
  }
  paymentMethodType: "card" | "cash"
  totalOrderPrice: number
  isPaid: boolean
  isDelivered: boolean
  paidAt?: string
  deliveredAt?: string
  createdAt: string
}

export interface OrderItem {
  count: number
  _id: string
  product: {
    _id: string
    title: string
    imageCover: string
    price: number
    id: string
  }
  price: number
}
