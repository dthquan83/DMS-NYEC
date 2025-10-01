"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Search,
  Bell,
  AlertTriangle,
  Info,
  CheckCircle,
  Clock,
  Settings,
  MoreHorizontal,
  Eye,
  Trash2,
} from "lucide-react"

import type { Notification } from "@/types/equipment"

// Mock notification data
const mockNotifications: Notification[] = [
  {
    id: "NOT001",
    type: "alert",
    title: "Thiết bị ATM001 báo lỗi",
    message: "ATM001 tại chi nhánh Đống Đa đang gặp sự cố kẹt tiền. Cần kiểm tra ngay lập tức.",
    priority: "high",
    isRead: false,
    createdAt: "2024-02-10T14:30:00Z",
    equipmentId: "ATM001",
  },
  {
    id: "NOT002",
    type: "maintenance",
    title: "Bảo trì định kỳ sắp đến hạn",
    message: "CDM002 tại chi nhánh Cầu Giấy cần được bảo trì định kỳ vào ngày 15/02/2024.",
    priority: "medium",
    isRead: false,
    createdAt: "2024-02-08T09:00:00Z",
    equipmentId: "CDM002",
  },
  {
    id: "NOT003",
    type: "system",
    title: "Cập nhật hệ thống thành công",
    message: "Hệ thống MMS đã được cập nhật lên phiên bản 2.1.0 với các tính năng mới.",
    priority: "low",
    isRead: true,
    createdAt: "2024-02-05T16:00:00Z",
  },
  {
    id: "NOT004",
    type: "reminder",
    title: "Nhắc nhở kiểm tra kho",
    message: "Linh kiện Sensor AFD sắp hết hàng. Số lượng còn lại: 3 chiếc.",
    priority: "medium",
    isRead: false,
    createdAt: "2024-02-07T11:00:00Z",
  },
]

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [readFilter, setReadFilter] = useState<string>("all")

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "alert":
        return <AlertTriangle className="w-5 h-5 text-red-500" />
      case "maintenance":
        return <Clock className="w-5 h-5 text-amber-500" />
      case "system":
        return <Settings className="w-5 h-5 text-emerald-500" />
      case "reminder":
        return <Bell className="w-5 h-5 text-purple-500" />
      default:
        return <Info className="w-5 h-5 text-gray-500" />
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "critical":
        return <Badge className="bg-red-100 text-red-800 border-red-200">Nghiêm trọng</Badge>
      case "high":
        return <Badge className="bg-orange-100 text-orange-800 border-orange-200">Cao</Badge>
      case "medium":
        return <Badge className="bg-amber-100 text-amber-800 border-amber-200">Trung bình</Badge>
      case "low":
        return <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">Thấp</Badge>
      default:
        return <Badge variant="outline">Không xác định</Badge>
    }
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notification) => (notification.id === id ? { ...notification, isRead: true } : notification))
    )
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notification) => ({ ...notification, isRead: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== id))
  }

  const filteredNotifications = notifications.filter((notification) => {
    const matchesSearch =
      notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = typeFilter === "all" || notification.type === typeFilter
    const matchesPriority = priorityFilter === "all" || notification.priority === priorityFilter
    const matchesRead =
      readFilter === "all" ||
      (readFilter === "read" && notification.isRead) ||
      (readFilter === "unread" && !notification.isRead)

    return matchesSearch && matchesType && matchesPriority && matchesRead
  })

  const stats = {
    total: notifications.length,
    unread: notifications.filter((n) => !n.isRead).length,
    critical: notifications.filter((n) => n.priority === "critical").length,
    high: notifications.filter((n) => n.priority === "high").length,
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent">
            Thông báo
          </h1>
          <p className="text-emerald-600">Quản lý và theo dõi các thông báo hệ thống</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={markAllAsRead}
            className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 bg-transparent"
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Đánh dấu tất cả đã đọc
          </Button>
          <Button className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white">
            <Settings className="w-4 h-4 mr-2" />
            Cài đặt thông báo
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <Bell className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-900">{stats.total}</p>
                <p className="text-sm text-emerald-600">Tổng thông báo</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-lg">
                <Bell className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-700">{stats.unread}</p>
                <p className="text-sm text-emerald-600">Chưa đọc</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-red-700">{stats.critical}</p>
                <p className="text-sm text-emerald-600">Nghiêm trọng</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-700">{stats.high}</p>
                <p className="text-sm text-emerald-600">Ưu tiên cao</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-sky-200 bg-white/80 backdrop-blur-sm shadow-lg">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
              <Input
                placeholder="Tìm kiếm thông báo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-[150px] border-emerald-200">
                <SelectValue placeholder="Loại" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả loại</SelectItem>
                <SelectItem value="alert">Cảnh báo</SelectItem>
                <SelectItem value="maintenance">Bảo trì</SelectItem>
                <SelectItem value="system">Hệ thống</SelectItem>
                <SelectItem value="reminder">Nhắc nhở</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-full sm:w-[150px] border-emerald-200">
                <SelectValue placeholder="Ưu tiên" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả mức độ</SelectItem>
                <SelectItem value="critical">Nghiêm trọng</SelectItem>
                <SelectItem value="high">Cao</SelectItem>
                <SelectItem value="medium">Trung bình</SelectItem>
                <SelectItem value="low">Thấp</SelectItem>
              </SelectContent>
            </Select>
            <Select value={readFilter} onValueChange={setReadFilter}>
              <SelectTrigger className="w-full sm:w-[150px] border-emerald-200">
                <SelectValue placeholder="Trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="unread">Chưa đọc</SelectItem>
                <SelectItem value="read">Đã đọc</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Notifications List */}
      <Card className="border-sky-200 bg-white/80 backdrop-blur-sm shadow-lg">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
          <CardTitle className="text-emerald-700">Danh sách thông báo</CardTitle>
          <CardDescription className="text-emerald-600">Tổng cộng {filteredNotifications.length} thông báo</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-emerald-100">
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 hover:bg-emerald-50/50 transition-colors ${!notification.isRead ? "bg-emerald-50/30" : ""}`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">{getTypeIcon(notification.type)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className={`font-medium ${!notification.isRead ? "text-emerald-900" : "text-emerald-700"}`}>
                            {notification.title}
                          </h3>
                          {!notification.isRead && <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>}
                        </div>
                        <p className="text-sm text-emerald-600 mb-2">{notification.message}</p>
                        <div className="flex items-center gap-3 text-xs text-emerald-500">
                          <span>{new Date(notification.createdAt).toLocaleString("vi-VN")}</span>
                          {notification.equipmentId && <span>Thiết bị: {notification.equipmentId}</span>}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getPriorityBadge(notification.priority)}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-emerald-100">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {!notification.isRead && (
                              <DropdownMenuItem onClick={() => markAsRead(notification.id)}>
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Đánh dấu đã đọc
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" />
                              Xem chi tiết
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => deleteNotification(notification.id)}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Xóa
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {filteredNotifications.length === 0 && (
              <div className="p-8 text-center text-emerald-600">
                <Bell className="w-12 h-12 mx-auto mb-4 text-emerald-300" />
                <p>Không có thông báo nào</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
