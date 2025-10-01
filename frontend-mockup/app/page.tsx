"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
  Settings,
  User,
  LogOut,
  BarChart3,
  Wrench,
  AlertTriangle,
  CheckCircle,
  Clock,
  Calendar,
  Users,
  FileText,
  Database,
  Menu,
} from "lucide-react"

// Import components
import Login from "@/components/login"
import EnhancedEquipmentManagement from "@/components/enhanced-equipment-management"
import AddUserDialog from "@/components/add-user-dialog"
import Notifications from "@/components/notifications"
import AdvancedReports from "@/components/advanced-reports"
import InventoryManagement from "@/components/inventory-management"
import SchedulingSystem from "@/components/scheduling-system"
import SettingsConfiguration from "@/components/settings-configuration"

import type { Equipment, User as UserType } from "@/types/equipment"

// Enhanced mock data
const enhancedEquipmentData: Equipment[] = [
  {
    id: "ATM001",
    serialNumber: "SN123456789",
    type: "ATM",
    model: "NCR SelfServ 84",
    manufacturer: "NCR",
    location: "Chi nhánh Đống Đa",
    address: "123 Đường Láng, Đống Đa, Hà Nội",
    status: "operational",
    customer: "VietcomBank",
    installationDate: "2023-01-15",
    warrantyExpiry: "2026-01-15",
    lastMaintenance: "2024-01-15",
    nextMaintenance: "2024-04-15",
    specifications: {
      voltage: "220V AC",
      power: "500W",
      dimensions: "1400x800x600mm",
      weight: "250kg",
      operatingTemp: "10-40°C",
    },
    maintenanceHistory: [
      {
        id: "MR001",
        equipmentId: "ATM001",
        type: "PM",
        date: "2024-01-15",
        technician: "Nguyễn Văn A",
        duration: 120,
        status: "completed",
        description: "Bảo trì định kỳ Q1/2024",
        partsUsed: [
          { partId: "P001", partName: "Bánh xe stripper", quantity: 1, unitPrice: 250000 },
          { partId: "P002", partName: "Sensor AFD", quantity: 1, unitPrice: 450000 },
        ],
        issues: [],
        photos: [],
        cost: 700000,
        notes: "Hoàn thành tốt, không có vấn đề",
      },
    ],
    documents: [
      {
        id: "D001",
        name: "Hướng dẫn bảo trì ATM001",
        type: "manual",
        url: "/docs/atm001-manual.pdf",
        uploadDate: "2023-01-15",
        size: 2048000,
      },
    ],
    createdAt: "2023-01-15T08:00:00Z",
    updatedAt: "2024-01-15T14:30:00Z",
  },
  {
    id: "CDM002",
    serialNumber: "SN987654321",
    type: "CDM",
    model: "Wincor Nixdorf ProCash 2100xe",
    manufacturer: "Wincor Nixdorf",
    location: "Chi nhánh Cầu Giấy",
    address: "456 Phố Duy Tân, Cầu Giấy, Hà Nội",
    status: "maintenance",
    customer: "BIDV",
    installationDate: "2023-02-20",
    warrantyExpiry: "2026-02-20",
    lastMaintenance: "2024-01-10",
    nextMaintenance: "2024-04-10",
    specifications: {
      voltage: "220V AC",
      power: "400W",
      dimensions: "1200x700x500mm",
      weight: "180kg",
      operatingTemp: "15-35°C",
    },
    maintenanceHistory: [],
    documents: [],
    createdAt: "2023-02-20T09:00:00Z",
    updatedAt: "2024-01-10T16:45:00Z",
  },
  {
    id: "CRM003",
    serialNumber: "SN456789123",
    type: "CRM",
    model: "Diebold Nixdorf DN Series",
    manufacturer: "Diebold Nixdorf",
    location: "Chi nhánh Ba Đình",
    address: "789 Phố Huế, Ba Đình, Hà Nội",
    status: "error",
    customer: "Techcombank",
    installationDate: "2023-03-10",
    warrantyExpiry: "2026-03-10",
    lastMaintenance: "2024-01-05",
    nextMaintenance: "2024-04-05",
    specifications: {
      voltage: "220V AC",
      power: "300W",
      dimensions: "1000x600x400mm",
      weight: "120kg",
      operatingTemp: "10-40°C",
    },
    maintenanceHistory: [],
    documents: [],
    createdAt: "2023-03-10T10:30:00Z",
    updatedAt: "2024-01-05T11:20:00Z",
  },
]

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

export default function Dashboard() {
  const [currentUser, setCurrentUser] = useState<UserType | null>(null)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [equipmentList, setEquipmentList] = useState<Equipment[]>(enhancedEquipmentData)
  const [userList, setUserList] = useState<UserType[]>(mockUsers)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // If not logged in, show login screen
  if (!currentUser) {
    return <Login onLogin={setCurrentUser} />
  }

  const handleAddEquipment = (equipment: Equipment) => {
    setEquipmentList((prev) => [...prev, equipment])
  }

  const handleAddUser = (user: UserType) => {
    setUserList((prev) => [...prev, user])
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setActiveTab("dashboard")
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "operational":
        return <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">Hoạt động</Badge>
      case "maintenance":
        return <Badge className="bg-amber-100 text-amber-800 border-amber-200">Bảo trì</Badge>
      case "error":
        return <Badge className="bg-red-100 text-red-800 border-red-200">Lỗi</Badge>
      case "offline":
        return <Badge className="bg-slate-100 text-slate-800 border-slate-200">Offline</Badge>
      default:
        return <Badge variant="outline">Không xác định</Badge>
    }
  }

  const stats = {
    totalEquipment: equipmentList.length,
    operationalEquipment: equipmentList.filter((e) => e.status === "operational").length,
    maintenanceEquipment: equipmentList.filter((e) => e.status === "maintenance").length,
    errorEquipment: equipmentList.filter((e) => e.status === "error").length,
    uptime: "94.2%",
    totalUsers: userList.length,
    activeUsers: userList.filter((u) => u.isActive).length,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-emerald-200 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            {/* Mobile menu toggle */}
            <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Menu className="w-5 h-5" />
            </Button>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center shadow-lg">
              <img src="/DSM-logo.png" alt="DSM Logo" className="w-10 h-10 object-contain" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent">
                DSM-NTEC MMS
              </h1>
              <p className="text-sm text-emerald-600">Maintenance Management System</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
              <Input
                placeholder="Tìm kiếm..."
                className="pl-10 w-40 lg:w-64 border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
              />
            </div>

            <Button variant="ghost" size="sm" className="relative hover:bg-emerald-50">
              <Bell className="w-5 h-5 text-emerald-600" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 hover:bg-emerald-50">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={currentUser.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-emerald-100 text-emerald-700">{currentUser.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="text-left hidden sm:block">
                    <p className="text-sm font-medium text-emerald-700">{currentUser.name}</p>
                    <p className="text-xs text-emerald-500">
                      {currentUser.role === "admin" ? "Quản trị viên" : "Kỹ thuật viên"}
                    </p>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem>
                  <User className="w-4 h-4 mr-2" />
                  Hồ sơ cá nhân
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="w-4 h-4 mr-2" />
                  Cài đặt
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Đăng xuất
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Mobile sidebar overlay */}
        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white/80 backdrop-blur-sm border-r border-emerald-200 shadow-sm min-h-screen transform ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 transition-transform duration-200 ease-in-out lg:block`}
        >
          <nav className="p-4">
            <div className="flex justify-between items-center mb-4 lg:hidden">
              <h2 className="text-lg font-semibold text-emerald-700">Menu</h2>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-emerald-600"
              >
                ✕
              </Button>
            </div>
            <div className="space-y-2">
              <Button
                variant={activeTab === "dashboard" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  activeTab === "dashboard"
                    ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg"
                    : "text-emerald-700 hover:bg-emerald-50"
                }`}
                onClick={() => {
                  setActiveTab("dashboard")
                  setMobileMenuOpen(false)
                }}
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Tổng quan
              </Button>
              <Button
                variant={activeTab === "equipment" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  activeTab === "equipment"
                    ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg"
                    : "text-emerald-700 hover:bg-emerald-50"
                }`}
                onClick={() => {
                  setActiveTab("equipment")
                  setMobileMenuOpen(false)
                }}
              >
                <Wrench className="w-4 h-4 mr-2" />
                Quản lý thiết bị
              </Button>
              <Button
                variant={activeTab === "reports" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  activeTab === "reports"
                    ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg"
                    : "text-emerald-700 hover:bg-emerald-50"
                }`}
                onClick={() => {
                  setActiveTab("reports")
                  setMobileMenuOpen(false)
                }}
              >
                <FileText className="w-4 h-4 mr-2" />
                Báo cáo nâng cao bằng AI
              </Button>
              <Button
                variant={activeTab === "inventory" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  activeTab === "inventory"
                    ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg"
                    : "text-emerald-700 hover:bg-emerald-50"
                }`}
                onClick={() => {
                  setActiveTab("inventory")
                  setMobileMenuOpen(false)
                }}
              >
                <Database className="w-4 h-4 mr-2" />
                Quản lý kho
              </Button>
              <Button
                variant={activeTab === "scheduling" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  activeTab === "scheduling"
                    ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg"
                    : "text-emerald-700 hover:bg-emerald-50"
                }`}
                onClick={() => {
                  setActiveTab("scheduling")
                  setMobileMenuOpen(false)
                }}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Lịch trình
              </Button>
              {currentUser.permissions &&
              (currentUser.permissions.includes("all") || currentUser.permissions.includes("users:read")) ? (
                <Button
                  variant={activeTab === "users" ? "default" : "ghost"}
                  className={`w-full justify-start ${
                    activeTab === "users"
                      ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg"
                      : "text-emerald-700 hover:bg-emerald-50"
                  }`}
                  onClick={() => {
                    setActiveTab("users")
                    setMobileMenuOpen(false)
                  }}
                >
                  <Users className="w-4 h-4 mr-2" />
                  Quản lý người dùng
                </Button>
              ) : null}
              <Button
                variant={activeTab === "notifications" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  activeTab === "notifications"
                    ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg"
                    : "text-emerald-700 hover:bg-emerald-50"
                }`}
                onClick={() => {
                  setActiveTab("notifications")
                  setMobileMenuOpen(false)
                }}
              >
                <Bell className="w-4 h-4 mr-2" />
                Thông báo
              </Button>
              <Button
                variant={activeTab === "settings" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  activeTab === "settings"
                    ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg"
                    : "text-emerald-700 hover:bg-emerald-50"
                }`}
                onClick={() => {
                  setActiveTab("settings")
                  setMobileMenuOpen(false)
                }}
              >
                <Settings className="w-4 h-4 mr-2" />
                Cài đặt
              </Button>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-6 w-full lg:w-auto">
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent">
                    Tổng quan hệ thống
                  </h1>
                  <p className="text-emerald-600">Chào mừng {currentUser.name} quay trở lại</p>
                </div>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-emerald-100 rounded-lg">
                        <Wrench className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-emerald-900">{stats.totalEquipment}</p>
                        <p className="text-sm text-emerald-600">Tổng thiết bị</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-emerald-100 rounded-lg">
                        <CheckCircle className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-emerald-700">{stats.operationalEquipment}</p>
                        <p className="text-sm text-emerald-600">Hoạt động</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-amber-100 rounded-lg">
                        <Clock className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-amber-700">{stats.maintenanceEquipment}</p>
                        <p className="text-sm text-emerald-600">Bảo trì</p>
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
                        <p className="text-2xl font-bold text-red-700">{stats.errorEquipment}</p>
                        <p className="text-sm text-emerald-600">Lỗi</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Equipment */}
              <Card className="border-sky-200 bg-white/80 backdrop-blur-sm shadow-lg">
                <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
                  <CardTitle className="text-emerald-700">Thiết bị gần đây</CardTitle>
                  <CardDescription className="text-emerald-600">Danh sách thiết bị được cập nhật gần đây</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  {/* Desktop Table View */}
                  <div className="hidden md:block">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-emerald-100">
                          <TableHead className="text-emerald-700">Mã thiết bị</TableHead>
                          <TableHead className="text-emerald-700">Loại</TableHead>
                          <TableHead className="text-emerald-700">Địa điểm</TableHead>
                          <TableHead className="text-emerald-700">Khách hàng</TableHead>
                          <TableHead className="text-emerald-700">Trạng thái</TableHead>
                          <TableHead className="text-emerald-700">Cập nhật</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {equipmentList.slice(0, 5).map((item) => (
                          <TableRow key={item.id} className="hover:bg-emerald-50/50 border-emerald-100">
                            <TableCell className="font-medium text-emerald-900">{item.id}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="border-emerald-200 text-emerald-700">
                                {item.type}
                              </Badge>
                            </TableCell>
                            <TableCell className="max-w-[200px] truncate text-emerald-800">{item.location}</TableCell>
                            <TableCell className="text-emerald-800">{item.customer}</TableCell>
                            <TableCell>{getStatusBadge(item.status)}</TableCell>
                            <TableCell className="text-emerald-600">
                              {new Date(item.updatedAt).toLocaleDateString("vi-VN")}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Mobile Card View */}
                  <div className="md:hidden space-y-4 p-4">
                    {equipmentList.slice(0, 5).map((item) => (
                      <Card key={item.id} className="border-emerald-200 bg-emerald-50/30">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="font-semibold text-emerald-900">{item.id}</h3>
                              <Badge variant="outline" className="border-emerald-200 text-emerald-700 mt-1">
                                {item.type}
                              </Badge>
                            </div>
                            {getStatusBadge(item.status)}
                          </div>
                          
                          <div className="space-y-2 text-sm">
                            <div className="text-emerald-800">
                              <span className="font-medium">Địa điểm:</span> {item.location}
                            </div>
                            <div className="text-emerald-800">
                              <span className="font-medium">Khách hàng:</span> {item.customer}
                            </div>
                            <div className="text-emerald-600">
                              <span className="font-medium">Cập nhật:</span> {new Date(item.updatedAt).toLocaleDateString("vi-VN")}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "equipment" && <EnhancedEquipmentManagement />}
          {activeTab === "reports" && <AdvancedReports />}
          {activeTab === "inventory" && <InventoryManagement />}
          {activeTab === "scheduling" && <SchedulingSystem />}
          {activeTab === "notifications" && <Notifications />}
          {activeTab === "settings" && <SettingsConfiguration />}

          {activeTab === "users" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent">
                    Quản lý người dùng
                  </h1>
                  <p className="text-emerald-600">Quản lý tài khoản và quyền truy cập</p>
                </div>
                <AddUserDialog onAddUser={handleAddUser} />
              </div>

              <Card className="border-sky-200 bg-white/80 backdrop-blur-sm shadow-lg">
                <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
                  <CardTitle className="text-emerald-700">Danh sách người dùng</CardTitle>
                  <CardDescription className="text-emerald-600">Tổng cộng {userList.length} người dùng</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  {/* Desktop Table View */}
                  <div className="hidden md:block">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-emerald-100">
                          <TableHead className="text-emerald-700">Người dùng</TableHead>
                          <TableHead className="text-emerald-700">Email</TableHead>
                          <TableHead className="text-emerald-700">Vai trò</TableHead>
                          <TableHead className="text-emerald-700">Phòng ban</TableHead>
                          <TableHead className="text-emerald-700">Trạng thái</TableHead>
                          <TableHead className="text-emerald-700">Ngày tạo</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {userList.map((user) => (
                          <TableRow key={user.id} className="hover:bg-emerald-50/50 border-emerald-100">
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar className="w-8 h-8">
                                  <AvatarImage src={user.avatar || "/placeholder.svg"} />
                                  <AvatarFallback className="bg-emerald-100 text-emerald-700">
                                    {user.name.charAt(0)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium text-emerald-900">{user.name}</p>
                                  <p className="text-sm text-emerald-600">@{user.username}</p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="text-emerald-800">{user.email}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="border-emerald-200 text-emerald-700">
                                {user.role === "admin" ? "Quản trị viên" : "Kỹ thuật viên"}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-emerald-800">{user.department}</TableCell>
                            <TableCell>
                              <Badge
                                variant={user.isActive ? "default" : "secondary"}
                                className={user.isActive ? "bg-emerald-100 text-emerald-800 border-emerald-200" : ""}
                              >
                                {user.isActive ? "Hoạt động" : "Tạm khóa"}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-emerald-600">
                              {new Date(user.createdAt).toLocaleDateString("vi-VN")}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Mobile Card View */}
                  <div className="md:hidden space-y-4 p-4">
                    {userList.map((user) => (
                      <Card key={user.id} className="border-emerald-200 bg-emerald-50/30">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <Avatar className="w-10 h-10">
                              <AvatarImage src={user.avatar || "/placeholder.svg"} />
                              <AvatarFallback className="bg-emerald-100 text-emerald-700">
                                {user.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex justify-between items-start">
                                <div>
                                  <h3 className="font-semibold text-emerald-900">{user.name}</h3>
                                  <p className="text-sm text-emerald-600">@{user.username}</p>
                                </div>
                                <Badge
                                  variant={user.isActive ? "default" : "secondary"}
                                  className={user.isActive ? "bg-emerald-100 text-emerald-800 border-emerald-200" : ""}
                                >
                                  {user.isActive ? "Hoạt động" : "Tạm khóa"}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-2 text-sm">
                            <div className="text-emerald-800">
                              <span className="font-medium">Email:</span> {user.email}
                            </div>
                            <div className="flex justify-between items-center">
                              <div className="text-emerald-800">
                                <span className="font-medium">Phòng ban:</span> {user.department}
                              </div>
                              <Badge variant="outline" className="border-emerald-200 text-emerald-700">
                                {user.role === "admin" ? "Quản trị viên" : "Kỹ thuật viên"}
                              </Badge>
                            </div>
                            <div className="text-emerald-600">
                              <span className="font-medium">Ngày tạo:</span> {new Date(user.createdAt).toLocaleDateString("vi-VN")}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
