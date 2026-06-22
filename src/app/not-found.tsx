import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center gap-6">
      <div className="text-8xl font-extrabold text-gray-100">404</div>
      <div className="-mt-12">
        <h1 className="text-2xl font-bold text-gray-900">Page not found</h1>
        <p className="text-gray-500 mt-2">The page you&apos;re looking for doesn&apos;t exist.</p>
      </div>
      <Link href="/">
        <Button className="bg-green-600 hover:bg-green-700">
          <Home className="w-4 h-4 mr-2" /> Back to Home
        </Button>
      </Link>
    </div>
  )
}
