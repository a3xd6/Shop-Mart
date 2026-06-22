import { Loader } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Loader className="w-8 h-8 animate-spin text-green-600" />
    </div>
  )
}
