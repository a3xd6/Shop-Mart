import { CheckCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function CheckoutSuccess() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center gap-6 py-16">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
        <CheckCircle className="w-12 h-12 text-green-600" />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
        <p className="text-gray-500 max-w-md">
          Thank you for your order. Your payment was processed successfully.
          You will receive a confirmation email shortly.
        </p>
      </div>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link href="/orders">
          <Button className="bg-green-600 hover:bg-green-700 px-8">View My Orders</Button>
        </Link>
        <Link href="/products">
          <Button variant="outline" className="px-8">Continue Shopping</Button>
        </Link>
      </div>
    </div>
  )
}
