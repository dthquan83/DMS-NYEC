"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileText, Wrench, Calendar, Info, X } from "lucide-react"
import type { Equipment } from "@/types/equipment"

interface EquipmentDetailProps {
  equipment: Equipment
  onClose: () => void
}

export default function EquipmentDetail({ equipment, onClose }: EquipmentDetailProps) {
  const [activeTab, setActiveTab] = useState("overview") // 'overview', 'maintenance', 'documents', 'specifications'

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "operational":
        return <Badge className="bg-green-100 text-green-800">Hoạt động</Badge>
      case "maintenance":
        return <Badge className="bg-yellow-100 text-yellow-800">Bảo trì</Badge>
      case "error":
        return <Badge variant="destructive">Lỗi</Badge>
      case "offline":
        return <Badge variant="secondary">Offline</Badge>
      default:
        return <Badge variant="outline">Không xác định</Badge>
    }
  }

  const getMaintenanceStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Hoàn thành</Badge>
      case "scheduled":
        return <Badge className="bg-blue-100 text-blue-800">Đã lên lịch</Badge>
      case "in-progress":
        return <Badge className="bg-yellow-100 text-yellow-800">Đang tiến hành</Badge>
      case "cancelled":
        return <Badge variant="destructive">Đã hủy</Badge>
      default:
        return <Badge variant="outline">Không xác định</Badge>
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto border-blue-200 shadow-lg">
        <CardHeader className="bg-blue-50 flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold text-blue-700">
              {equipment.model} ({equipment.id})
            </CardTitle>
            <CardDescription className="text-blue-600">Chi tiết thiết bị và lịch sử.</CardDescription>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
            <span className="sr-only">Đóng</span>
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="border-b border-blue-200">
            <nav className="flex space-x-4 px-4 pt-2">
              <Button
                variant="ghost"
                className={`rounded-b-none ${activeTab === "overview" ? "border-b-2 border-blue-600 text-blue-700 font-semibold" : "text-gray-600"}`}
                onClick={() => setActiveTab("overview")}
              >
                <Info className="mr-2 h-4 w-4" /> Tổng quan
              </Button>
              <Button
                variant="ghost"
                className={`rounded-b-none ${activeTab === "specifications" ? "border-b-2 border-blue-600 text-blue-700 font-semibold" : "text-gray-600"}`}
                onClick={() => setActiveTab("specifications")}
              >
                <Wrench className="mr-2 h-4 w-4" /> Thông số kỹ thuật
              </Button>
              <Button
                variant="ghost"
                className={`rounded-b-none ${activeTab === "maintenance" ? "border-b-2 border-blue-600 text-blue-700 font-semibold" : "text-gray-600"}`}
                onClick={() => setActiveTab("maintenance")}
              >
                <Calendar className="mr-2 h-4 w-4" /> Lịch sử bảo trì
              </Button>
              <Button
                variant="ghost"
                className={`rounded-b-none ${activeTab === "documents" ? "border-b-2 border-blue-600 text-blue-700 font-semibold" : "text-gray-600"}`}
                onClick={() => setActiveTab("documents")}
              >
                <FileText className="mr-2 h-4 w-4" /> Tài liệu
              </Button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === "overview" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-blue-700">Thông tin chung</h3>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Serial Number:</span> {equipment.serialNumber}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Loại:</span> {equipment.type}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Nhà sản xuất:</span> {equipment.manufacturer}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Khách hàng:</span> {equipment.customer}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Trạng thái:</span> {getStatusBadge(equipment.status)}
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-blue-700">Vị trí & Lịch trình</h3>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Địa điểm:</span> {equipment.location}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Địa chỉ:</span> {equipment.address}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Ngày cài đặt:</span>{" "}
                    {new Date(equipment.installationDate).toLocaleDateString("vi-VN")}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Hết bảo hành:</span>{" "}
                    {new Date(equipment.warrantyExpiry).toLocaleDateString("vi-VN")}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Bảo trì tiếp theo:</span>{" "}
                    {new Date(equipment.nextMaintenance).toLocaleDateString("vi-VN")}
                  </p>
                </div>
              </div>
            )}

            {activeTab === "specifications" && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-blue-700">Thông số kỹ thuật chi tiết</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Điện áp:</span> {equipment.specifications.voltage}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Công suất:</span> {equipment.specifications.power}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Kích thước:</span> {equipment.specifications.dimensions}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Trọng lượng:</span> {equipment.specifications.weight}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Nhiệt độ hoạt động:</span> {equipment.specifications.operatingTemp}
                  </p>
                </div>
              </div>
            )}

            {activeTab === "maintenance" && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-blue-700">Lịch sử bảo trì</h3>
                {equipment.maintenanceHistory && equipment.maintenanceHistory.length > 0 ? (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Mã BC</TableHead>
                          <TableHead>Loại</TableHead>
                          <TableHead>Ngày</TableHead>
                          <TableHead>Kỹ thuật viên</TableHead>
                          <TableHead>Trạng thái</TableHead>
                          <TableHead>Chi phí</TableHead>
                          <TableHead>Mô tả</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {equipment.maintenanceHistory.map((record) => (
                          <TableRow key={record.id}>
                            <TableCell className="font-medium">{record.id}</TableCell>
                            <TableCell>
                              <Badge variant="outline">{record.type}</Badge>
                            </TableCell>
                            <TableCell>{new Date(record.date).toLocaleDateString("vi-VN")}</TableCell>
                            <TableCell>{record.technician}</TableCell>
                            <TableCell>{getMaintenanceStatusBadge(record.status)}</TableCell>
                            <TableCell>{record.cost?.toLocaleString("vi-VN")} VND</TableCell>
                            <TableCell className="max-w-[250px] truncate">{record.description}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">Không có lịch sử bảo trì.</p>
                )}
              </div>
            )}

            {activeTab === "documents" && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-blue-700">Tài liệu liên quan</h3>
                {equipment.documents && equipment.documents.length > 0 ? (
                  <ul className="space-y-2">
                    {equipment.documents.map((doc) => (
                      <li key={doc.id} className="flex items-center gap-2 text-sm text-blue-600 hover:underline">
                        <FileText className="w-4 h-4" />
                        <a href={doc.url} target="_blank" rel="noopener noreferrer">
                          {doc.name} ({doc.type})
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-500">Không có tài liệu nào.</p>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
