"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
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
  Plus,
  Package,
  AlertTriangle,
  TrendingDown,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
} from "lucide-react"

import type { InventoryItem } from "@/types/equipment"

// Mock inventory data
const mockInventory: InventoryItem[] = [
  {
    id: "P001",
    partNumber: "NCR-001",
    name: "Bánh xe stripper",
    description: "Bánh xe stripper cho máy ATM NCR",
    category: "Cơ khí",
    quantity: 15,
    minQuantity: 5,
    maxQuantity: 50,
    unitPrice: 250000,
    supplier: "NCR Vietnam",
    location: "Kho A-01",
    lastRestocked: "2024-01-10",
    status: "in-stock",
  },
  {
    id: "P002",
    partNumber: "WN-AFD-001",
    name: "Sensor AFD",
    description: "Cảm biến phát hiện tiền giả",
    category: "Điện tử",
    quantity: 3,
    minQuantity: 5,
    maxQuantity: 20,
    unitPrice: 450000,
    supplier: "Wincor Nixdorf",
    location: "Kho B-02",
    lastRestocked: "2023-12-15",
    status: "low-stock",
  },
  {
    id: "P003",
    partNumber: "DN-LCD-001",
    name: "Màn hình LCD 15 inch",
    description: "Màn hình LCD cho máy CRM",
    category: "Hiển thị",
    quantity: 0,
    minQuantity: 2,
    maxQuantity: 10,
    unitPrice: 1200000,
    supplier: "Diebold Nixdorf",
    location: "Kho C-03",
    lastRestocked: "2023-11-20",
    status: "out-of-stock",
  },
]

export default function InventoryManagement() {
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "in-stock":
        return <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">Còn hàng</Badge>
      case "low-stock":
        return <Badge className="bg-amber-100 text-amber-800 border-amber-200">Sắp hết</Badge>
      case "out-of-stock":
        return <Badge className="bg-red-100 text-red-800 border-red-200">Hết hàng</Badge>
      case "expired":
        return <Badge className="bg-slate-100 text-slate-800 border-slate-200">Hết hạn</Badge>
      default:
        return <Badge variant="outline">Không xác định</Badge>
    }
  }

  const filteredInventory = inventory.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.partNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.supplier.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || item.status === statusFilter
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter

    return matchesSearch && matchesStatus && matchesCategory
  })

  const stats = {
    totalItems: inventory.length,
    inStock: inventory.filter((item) => item.status === "in-stock").length,
    lowStock: inventory.filter((item) => item.status === "low-stock").length,
    outOfStock: inventory.filter((item) => item.status === "out-of-stock").length,
    totalValue: inventory.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0),
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent">
            Quản lý kho
          </h1>
          <p className="text-emerald-600">Quản lý linh kiện và vật tư bảo trì</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Button variant="outline" className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 bg-transparent w-full sm:w-auto">
            <Upload className="w-4 h-4 mr-2" />
            Import
          </Button>
          <Button variant="outline" className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 bg-transparent w-full sm:w-auto">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white w-full sm:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            Thêm linh kiện
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <Package className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-900">{stats.totalItems}</p>
                <p className="text-sm text-emerald-600">Tổng mặt hàng</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <Package className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-700">{stats.inStock}</p>
                <p className="text-sm text-emerald-600">Còn hàng</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-700">{stats.lowStock}</p>
                <p className="text-sm text-emerald-600">Sắp hết</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <TrendingDown className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-red-700">{stats.outOfStock}</p>
                <p className="text-sm text-emerald-600">Hết hàng</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Package className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-700">{(stats.totalValue / 1000000).toFixed(1)}M</p>
                <p className="text-sm text-emerald-600">Giá trị kho</p>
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
                placeholder="Tìm kiếm theo tên, mã linh kiện, nhà cung cấp..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px] border-emerald-200">
                <SelectValue placeholder="Trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả trạng thái</SelectItem>
                <SelectItem value="in-stock">Còn hàng</SelectItem>
                <SelectItem value="low-stock">Sắp hết</SelectItem>
                <SelectItem value="out-of-stock">Hết hàng</SelectItem>
                <SelectItem value="expired">Hết hạn</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-[180px] border-emerald-200">
                <SelectValue placeholder="Danh mục" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả danh mục</SelectItem>
                <SelectItem value="Cơ khí">Cơ khí</SelectItem>
                <SelectItem value="Điện tử">Điện tử</SelectItem>
                <SelectItem value="Hiển thị">Hiển thị</SelectItem>
                <SelectItem value="Phần mềm">Phần mềm</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      <Card className="border-sky-200 bg-white/80 backdrop-blur-sm shadow-lg">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
          <CardTitle className="text-emerald-700">Danh sách linh kiện</CardTitle>
          <CardDescription className="text-emerald-600">Tổng cộng {filteredInventory.length} linh kiện</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {/* Desktop Table View */}
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow className="border-emerald-100">
                  <TableHead className="text-emerald-700">Mã linh kiện</TableHead>
                  <TableHead className="text-emerald-700">Tên linh kiện</TableHead>
                  <TableHead className="text-emerald-700">Danh mục</TableHead>
                  <TableHead className="text-emerald-700">Số lượng</TableHead>
                  <TableHead className="text-emerald-700">Đơn giá</TableHead>
                  <TableHead className="text-emerald-700">Nhà cung cấp</TableHead>
                  <TableHead className="text-emerald-700">Vị trí</TableHead>
                  <TableHead className="text-emerald-700">Trạng thái</TableHead>
                  <TableHead className="text-emerald-700">Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventory.map((item) => (
                  <TableRow key={item.id} className="hover:bg-emerald-50/50 border-emerald-100">
                    <TableCell className="font-medium text-emerald-900">{item.partNumber}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-emerald-900">{item.name}</p>
                        <p className="text-sm text-emerald-600 truncate max-w-[200px]">{item.description}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="border-emerald-200 text-emerald-700">
                        {item.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-emerald-800">
                      <div className="flex flex-col">
                        <span className="font-medium">{item.quantity}</span>
                        <span className="text-xs text-emerald-500">Min: {item.minQuantity}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-emerald-800">{item.unitPrice.toLocaleString("vi-VN")} VNĐ</TableCell>
                    <TableCell className="text-emerald-800">{item.supplier}</TableCell>
                    <TableCell className="text-emerald-800">{item.location}</TableCell>
                    <TableCell>{getStatusBadge(item.status)}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-emerald-50">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="w-4 h-4 mr-2" />
                            Xem chi tiết
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Chỉnh sửa
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Package className="w-4 h-4 mr-2" />
                            Nhập kho
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Xóa
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4 p-4">
            {filteredInventory.map((item) => (
              <Card key={item.id} className="border-emerald-200 bg-emerald-50/30">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-emerald-900">{item.partNumber}</h3>
                      <p className="font-medium text-emerald-700 mt-1">{item.name}</p>
                      <Badge variant="outline" className="border-emerald-200 text-emerald-700 mt-2">
                        {item.category}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(item.status)}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-emerald-50">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="w-4 h-4 mr-2" />
                            Xem chi tiết
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Chỉnh sửa
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Package className="w-4 h-4 mr-2" />
                            Nhập kho
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Xóa
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="text-emerald-800">
                      <span className="font-medium">Mô tả:</span> {item.description}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-emerald-800">
                        <span className="font-medium">Số lượng:</span> {item.quantity}
                        <span className="block text-xs text-emerald-500">Min: {item.minQuantity}</span>
                      </div>
                      <div className="text-emerald-800">
                        <span className="font-medium">Đơn giá:</span> {item.unitPrice.toLocaleString("vi-VN")} VNĐ
                      </div>
                    </div>
                    <div className="text-emerald-800">
                      <span className="font-medium">Nhà cung cấp:</span> {item.supplier}
                    </div>
                    <div className="text-emerald-800">
                      <span className="font-medium">Vị trí:</span> {item.location}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
