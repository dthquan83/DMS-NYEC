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
  Download,
  Upload,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  FileText,
  Calendar,
  MapPin,
  Wrench,
} from "lucide-react"

import AddEquipmentDialog from "@/components/add-equipment-dialog"
import EquipmentDetail from "@/components/equipment-detail"
import EquipmentImport from "@/components/equipment-import"
import type { Equipment } from "@/types/equipment"

// Mock data
const mockEquipment: Equipment[] = [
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
    maintenanceHistory: [],
    documents: [],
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

export default function EnhancedEquipmentManagement() {
  const [equipmentList, setEquipmentList] = useState<Equipment[]>(mockEquipment)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null)
  const [showImportDialog, setShowImportDialog] = useState(false)

  const handleAddEquipment = (equipment: Equipment) => {
    setEquipmentList((prev) => [...prev, equipment])
  }

  const handleViewEquipment = (equipment: Equipment) => {
    setSelectedEquipment(equipment)
  }

  const handleCloseDetail = () => {
    setSelectedEquipment(null)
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

  const filteredEquipment = equipmentList.filter((equipment) => {
    const matchesSearch =
      equipment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      equipment.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      equipment.customer.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || equipment.status === statusFilter
    const matchesType = typeFilter === "all" || equipment.type === typeFilter

    return matchesSearch && matchesStatus && matchesType
  })

  if (selectedEquipment) {
    return <EquipmentDetail equipment={selectedEquipment} onClose={handleCloseDetail} />
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent">
            Quản lý thiết bị
          </h1>
          <p className="text-emerald-600">Quản lý và theo dõi tất cả thiết bị trong hệ thống</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={() => setShowImportDialog(true)}
            className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 w-full sm:w-auto"
          >
            <Upload className="w-4 h-4 mr-2" />
            Import
          </Button>
          <Button variant="outline" className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 bg-transparent w-full sm:w-auto">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <div className="w-full sm:w-auto">
            <AddEquipmentDialog onAddEquipment={handleAddEquipment} />
          </div>
        </div>
      </div>

      {/* Filters */}
      <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
              <Input
                placeholder="Tìm kiếm theo mã, địa điểm, khách hàng..."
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
                <SelectItem value="operational">Hoạt động</SelectItem>
                <SelectItem value="maintenance">Bảo trì</SelectItem>
                <SelectItem value="error">Lỗi</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-[180px] border-emerald-200">
                <SelectValue placeholder="Loại thiết bị" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả loại</SelectItem>
                <SelectItem value="ATM">ATM</SelectItem>
                <SelectItem value="CDM">CDM</SelectItem>
                <SelectItem value="CRM">CRM</SelectItem>
                <SelectItem value="Kiosk">Kiosk</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Equipment List - Desktop Table / Mobile Cards */}
      <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
          <CardTitle className="text-emerald-700">Danh sách thiết bị</CardTitle>
          <CardDescription className="text-emerald-600">Tổng cộng {filteredEquipment.length} thiết bị</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {/* Desktop Table View */}
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow className="border-emerald-100">
                  <TableHead className="text-emerald-700">Mã thiết bị</TableHead>
                  <TableHead className="text-emerald-700">Loại</TableHead>
                  <TableHead className="text-emerald-700">Model</TableHead>
                  <TableHead className="text-emerald-700">Địa điểm</TableHead>
                  <TableHead className="text-emerald-700">Khách hàng</TableHead>
                  <TableHead className="text-emerald-700">Trạng thái</TableHead>
                  <TableHead className="text-emerald-700">Bảo trì tiếp theo</TableHead>
                  <TableHead className="text-emerald-700">Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEquipment.map((equipment) => (
                  <TableRow key={equipment.id} className="hover:bg-emerald-50/50 border-emerald-100">
                    <TableCell className="font-medium text-emerald-900">{equipment.id}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="border-emerald-200 text-emerald-700">
                        {equipment.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-emerald-800">{equipment.model}</TableCell>
                    <TableCell className="max-w-[200px] truncate text-emerald-800">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-emerald-500" />
                        {equipment.location}
                      </div>
                    </TableCell>
                    <TableCell className="text-emerald-800">{equipment.customer}</TableCell>
                    <TableCell>{getStatusBadge(equipment.status)}</TableCell>
                    <TableCell className="text-emerald-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-emerald-500" />
                        {new Date(equipment.nextMaintenance).toLocaleDateString("vi-VN")}
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-emerald-50">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewEquipment(equipment)}>
                            <Eye className="w-4 h-4 mr-2" />
                            Xem chi tiết
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Chỉnh sửa
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Wrench className="w-4 h-4 mr-2" />
                            Lên lịch bảo trì
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileText className="w-4 h-4 mr-2" />
                            Tạo báo cáo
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
            {filteredEquipment.map((equipment) => (
              <Card key={equipment.id} className="border-emerald-200 bg-emerald-50/30">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-emerald-900">{equipment.id}</h3>
                      <Badge variant="outline" className="border-emerald-200 text-emerald-700 mt-1">
                        {equipment.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(equipment.status)}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-emerald-50">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewEquipment(equipment)}>
                            <Eye className="w-4 h-4 mr-2" />
                            Xem chi tiết
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Chỉnh sửa
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Wrench className="w-4 h-4 mr-2" />
                            Lên lịch bảo trì
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileText className="w-4 h-4 mr-2" />
                            Tạo báo cáo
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
                      <span className="font-medium">Model:</span> {equipment.model}
                    </div>
                    <div className="text-emerald-800">
                      <span className="font-medium">Khách hàng:</span> {equipment.customer}
                    </div>
                    <div className="flex items-center gap-1 text-emerald-800">
                      <MapPin className="w-3 h-3 text-emerald-500" />
                      <span className="font-medium">Địa điểm:</span> {equipment.location}
                    </div>
                    <div className="flex items-center gap-1 text-emerald-600">
                      <Calendar className="w-3 h-3 text-emerald-500" />
                      <span className="font-medium">Bảo trì tiếp theo:</span> {new Date(equipment.nextMaintenance).toLocaleDateString("vi-VN")}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {showImportDialog && (
        <EquipmentImport
          onImport={(equipment) => {
            setEquipmentList((prev) => [...prev, ...equipment])
            setShowImportDialog(false)
          }}
        />
      )}
    </div>
  )
}
