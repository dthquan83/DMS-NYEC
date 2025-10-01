"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Eye, EyeOff, Lock, User, Loader2 } from "lucide-react"
import type { User as UserType } from "@/types/equipment"

interface LoginProps {
  onLogin: (user: UserType) => void
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const mockUsers: UserType[] = [
    {
      id: "1",
      username: "admin",
      name: "Quản trị viên hệ thống",
      email: "admin@dsm-ntec.com",
      phone: "0123456789",
      role: "admin",
      department: "IT",
      avatar: "/placeholder.svg?height=40&width=40&text=Admin",
      permissions: ["all"],
      isActive: true,
      createdAt: "2023-01-01T00:00:00Z",
    },
    {
      id: "2",
      username: "technician",
      name: "Kỹ thuật viên bảo trì",
      email: "tech@dsm-ntec.com",
      phone: "0987654321",
      role: "technician",
      department: "Kỹ thuật",
      avatar: "/placeholder.svg?height=40&width=40&text=Tech",
      permissions: ["equipment:read", "maintenance:write", "reports:read", "inventory:read"],
      isActive: true,
      createdAt: "2023-01-01T00:00:00Z",
    },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock authentication logic - only check username and password
    const foundUser = mockUsers.find(
      (user) => user.username === username && password === "password", // Hardcoded password for demo
    )

    if (foundUser) {
      onLogin(foundUser)
    } else {
      setError("Tên đăng nhập hoặc mật khẩu không đúng.")
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 p-4">
      <Card className="w-full max-w-md border-emerald-200 shadow-xl">
        <CardHeader className="text-center bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg bg-white">
            <img src="/DSM-logo.png" alt="DSM Logo" className="w-12 h-12 object-contain" />
          </div>
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent">
            DSM-NTEC MMS
          </CardTitle>
          <CardDescription className="text-emerald-600">Maintenance Management System</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-emerald-700">
                Tên đăng nhập
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Nhập tên đăng nhập"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10 border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-emerald-700">
                Mật khẩu
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Nhập mật khẩu"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-emerald-400 hover:text-emerald-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white shadow-lg"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Đang đăng nhập...
                </>
              ) : (
                "Đăng nhập"
              )}
            </Button>
          </form>

        </CardContent>
      </Card>
    </div>
  )
}
