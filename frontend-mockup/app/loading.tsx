import { Loader2 } from "lucide-react"

export default function Loading() {
  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="flex flex-col items-center gap-4 text-blue-600">
        <Loader2 className="h-12 w-12 animate-spin" />
        <p className="text-lg font-medium">Đang tải...</p>
      </div>
    </div>
  )
}
