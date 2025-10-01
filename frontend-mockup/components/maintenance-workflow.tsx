"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, UploadCloud, CheckCircle, X } from "lucide-react"
import FileUploadMaintenance from "@/components/file-upload-maintenance"
import { toast } from "@/components/ui/use-toast"
import type { MaintenanceRecord, Equipment, PartUsed } from "@/types/equipment"

export default function MaintenanceWorkflow() {
  const [maintenanceRecords, setMaintenanceRecords] = useState<MaintenanceRecord[]>([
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
    {
      id: "MR002",
      equipmentId: "CDM002",
      type: "CM",
      date: "2024-03-10",
      technician: "Trần Văn B",
      duration: 180,
      status: "completed",
      description: "Sửa chữa lỗi kẹt tiền",
      partsUsed: [],
      issues: ["Kẹt tiền ở khay 2"],
      photos: [],
      cost: 1200000,
      notes: "Đã thay thế bộ phận cảm biến",
    },
    {
      id: "MR003",
      equipmentId: "CRM003",
      type: "PM",
      date: "2024-04-05",
      technician: "Lê Thị C",
      duration: 90,
      status: "scheduled",
      description: "Bảo trì định kỳ Q2/2024",
      partsUsed: [],
      issues: [],
      photos: [],
      cost: 0,
      notes: "Chờ thực hiện",
    },
  ])

  const [newRecord, setNewRecord] = useState<Partial<MaintenanceRecord>>({
    equipmentId: "",
    type: "PM",
    date: new Date().toISOString().split("T")[0],
    technician: "",
    duration: 0,
    status: "scheduled",
    description: "",
    partsUsed: [],
    issues: [],
    photos: [],
    cost: 0,
    notes: "",
  })
  const [newPart, setNewPart] = useState<PartUsed>({ partId: "", partName: "", quantity: 0, unitPrice: 0 })
  const [newIssue, setNewIssue] = useState("")

  const mockEquipmentList: Equipment[] = [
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

  const mockTechnicians = ["Nguyễn Văn A", "Trần Văn B", "Lê Thị C"]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target
    setNewRecord((prev) => ({ ...prev, [id]: value }))
  }

  const handleSelectChange = (value: string, id: string) => {
    setNewRecord((prev) => ({ ...prev, [id]: value }))
  }

  const handleAddPart = () => {
    if (newPart.partName && newPart.quantity > 0 && newPart.unitPrice >= 0) {
      setNewRecord((prev) => ({
        ...prev,
        partsUsed: [...(prev.partsUsed || []), { ...newPart, partId: `P${Date.now()}` }],
        cost: (prev.cost || 0) + newPart.quantity * newPart.unitPrice,
      }))
      setNewPart({ partId: "", partName: "", quantity: 0, unitPrice: 0 })
    } else {
      toast({
        title: "Lỗi thêm phụ tùng",
        description: "Vui lòng điền đầy đủ thông tin phụ tùng và đảm bảo số lượng > 0.",
        variant: "destructive",
      })
    }
  }

  const handleRemovePart = (index: number) => {
    const removedPart = newRecord.partsUsed?.[index]
    if (removedPart) {
      setNewRecord((prev) => {
        const updatedParts = prev.partsUsed?.filter((_, i) => i !== index)
        const updatedCost = (prev.cost || 0) - removedPart.quantity * removedPart.unitPrice
        return { ...prev, partsUsed: updatedParts, cost: updatedCost }
      })
    }
  }

  const handleAddIssue = () => {
    if (newIssue.trim()) {
      setNewRecord((prev) => ({
        ...prev,
        issues: [...(prev.issues || []), newIssue.trim()],
      }))
      setNewIssue("")
    }
  }

  const handleRemoveIssue = (index: number) => {
    setNewRecord((prev) => ({
      ...prev,
      issues: prev.issues?.filter((_, i) => i !== index),
    }))
  }

  const handleFileUpload = (uploadedFiles: { name: string; url: string; size: number; type: string }[]) => {
    setNewRecord((prev) => ({
      ...prev,
      photos: [...(prev.photos || []), ...uploadedFiles.map((f) => f.url)],
    }))
    toast({
      title: "Tải lên ảnh thành công",
      description: `${uploadedFiles.length} ảnh đã được thêm vào báo cáo.`,
    })
  }

  const handleSubmitRecord = (e: React.FormEvent) => {
    e.preventDefault()
    if (
      !newRecord.equipmentId ||
      !newRecord.technician ||
      !newRecord.date ||
      !newRecord.description ||
      newRecord.duration === undefined
    ) {
      toast({
        title: "Lỗi tạo báo cáo",
        description: "Vui lòng điền đầy đủ các trường bắt buộc.",
        variant: "destructive",
      })
      return
    }

    const recordToSave: MaintenanceRecord = {
      id: `MR${Date.now()}`,
      equipmentId: newRecord.equipmentId,
      type: newRecord.type || "PM",
      date: newRecord.date,
      technician: newRecord.technician,
      duration: newRecord.duration,
      status: newRecord.status || "scheduled",
      description: newRecord.description,
      partsUsed: newRecord.partsUsed || [],
      issues: newRecord.issues || [],
      photos: newRecord.photos || [],
      cost: newRecord.cost || 0,
      notes: newRecord.notes || "",
    }

    setMaintenanceRecords((prev) => [...prev, recordToSave])
    toast({
      title: "Tạo báo cáo bảo trì thành công",
      description: `Báo cáo cho thiết bị ${recordToSave.equipmentId} đã được tạo.`,
    })

    // Reset form
    setNewRecord({
      equipmentId: "",
      type: "PM",
      date: new Date().toISOString().split("T")[0],
      technician: "",
      duration: 0,
      status: "scheduled",
      description: "",
      partsUsed: [],
      issues: [],
      photos: [],
      cost: 0,
      notes: "",
    })
  }

  const getStatusBadge = (status: string) => {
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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-blue-700">Quy trình bảo trì</h1>
          <p className="text-blue-600">Quản lý và theo dõi các hoạt động bảo trì.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="mr-2 h-4 w-4" /> Tạo yêu cầu bảo trì
        </Button>
      </div>

      <Card className="border-blue-200">
        <CardHeader className="bg-blue-50">
          <CardTitle className="text-blue-700">Tạo báo cáo bảo trì mới</CardTitle>
          <CardDescription>Điền thông tin chi tiết về hoạt động bảo trì.</CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <form onSubmit={handleSubmitRecord} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-blue-700">Thông tin chung</h3>
              <div className="space-y-2">
                <Label htmlFor="equipmentId">Thiết bị</Label>
                <Select
                  value={newRecord.equipmentId}
                  onValueChange={(value) => handleSelectChange(value, "equipmentId")}
                >
                  <SelectTrigger id="equipmentId">
                    <SelectValue placeholder="Chọn thiết bị" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockEquipmentList.map((eq) => (
                      <SelectItem key={eq.id} value={eq.id}>
                        {eq.id} - {eq.model} ({eq.location})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Loại bảo trì</Label>
                <Select value={newRecord.type} onValueChange={(value) => handleSelectChange(value, "type")}>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Chọn loại" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PM">Bảo trì định kỳ (PM)</SelectItem>
                    <SelectItem value="CM">Bảo trì sửa chữa (CM)</SelectItem>
                    <SelectItem value="Installation">Lắp đặt</SelectItem>
                    <SelectItem value="Upgrade">Nâng cấp</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Ngày thực hiện</Label>
                <Input id="date" type="date" value={newRecord.date} onChange={handleInputChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="technician">Kỹ thuật viên</Label>
                <Select value={newRecord.technician} onValueChange={(value) => handleSelectChange(value, "technician")}>
                  <SelectTrigger id="technician">
                    <SelectValue placeholder="Chọn kỹ thuật viên" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockTechnicians.map((tech) => (
                      <SelectItem key={tech} value={tech}>
                        {tech}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Thời lượng (phút)</Label>
                <Input id="duration" type="number" value={newRecord.duration} onChange={handleInputChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Trạng thái</Label>
                <Select value={newRecord.status} onValueChange={(value) => handleSelectChange(value, "status")}>
                  <SelectTrigger id="status">
                    <SelectValue placeholder="Chọn trạng thái" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="scheduled">Đã lên lịch</SelectItem>
                    <SelectItem value="in-progress">Đang tiến hành</SelectItem>
                    <SelectItem value="completed">Hoàn thành</SelectItem>
                    <SelectItem value="cancelled">Đã hủy</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-blue-700">Chi tiết & Tài liệu</h3>
              <div className="space-y-2">
                <Label htmlFor="description">Mô tả công việc</Label>
                <Textarea
                  id="description"
                  value={newRecord.description}
                  onChange={handleInputChange}
                  placeholder="Mô tả chi tiết công việc đã thực hiện..."
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Ghi chú</Label>
                <Textarea
                  id="notes"
                  value={newRecord.notes}
                  onChange={handleInputChange}
                  placeholder="Thêm ghi chú bổ sung..."
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label>Phụ tùng đã sử dụng</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Tên phụ tùng"
                    value={newPart.partName}
                    onChange={(e) => setNewPart((prev) => ({ ...prev, partName: e.target.value }))}
                  />
                  <Input
                    type="number"
                    placeholder="SL"
                    className="w-20"
                    value={newPart.quantity === 0 ? "" : newPart.quantity}
                    onChange={(e) =>
                      setNewPart((prev) => ({ ...prev, quantity: Number.parseInt(e.target.value) || 0 }))
                    }
                  />
                  <Input
                    type="number"
                    placeholder="Đơn giá"
                    className="w-24"
                    value={newPart.unitPrice === 0 ? "" : newPart.unitPrice}
                    onChange={(e) =>
                      setNewPart((prev) => ({ ...prev, unitPrice: Number.parseFloat(e.target.value) || 0 }))
                    }
                  />
                  <Button type="button" variant="outline" size="icon" onClick={handleAddPart}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {newRecord.partsUsed && newRecord.partsUsed.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {newRecord.partsUsed.map((part, index) => (
                      <li
                        key={index}
                        className="flex items-center justify-between text-sm text-gray-700 bg-gray-50 p-2 rounded-md"
                      >
                        <span>
                          {part.partName} (x{part.quantity}) - {part.unitPrice.toLocaleString("vi-VN")} VND
                        </span>
                        <Button type="button" variant="ghost" size="sm" onClick={() => handleRemovePart(index)}>
                          <X className="w-4 h-4" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="text-sm font-medium text-gray-800 mt-2">
                  Tổng chi phí phụ tùng: {newRecord.cost?.toLocaleString("vi-VN") || 0} VND
                </p>
              </div>

              <div className="space-y-2">
                <Label>Vấn đề phát sinh</Label>
                <div className="flex gap-2">
                  <Input placeholder="Mô tả vấn đề" value={newIssue} onChange={(e) => setNewIssue(e.target.value)} />
                  <Button type="button" variant="outline" size="icon" onClick={handleAddIssue}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {newRecord.issues && newRecord.issues.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {newRecord.issues.map((issue, index) => (
                      <li
                        key={index}
                        className="flex items-center justify-between text-sm text-gray-700 bg-gray-50 p-2 rounded-md"
                      >
                        <span>{issue}</span>
                        <Button type="button" variant="ghost" size="sm" onClick={() => handleRemoveIssue(index)}>
                          <X className="w-4 h-4" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="space-y-2">
                <Label>Tải lên ảnh/tài liệu</Label>
                <FileUploadMaintenance onFileUpload={handleFileUpload} />
                {newRecord.photos && newRecord.photos.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {newRecord.photos.map((photoUrl, index) => (
                      <Badge key={index} variant="secondary" className="flex items-center gap-1">
                        <UploadCloud className="w-3 h-3" />
                        <span>Ảnh {index + 1}</span>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="md:col-span-2 flex justify-end">
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                <CheckCircle className="mr-2 h-4 w-4" /> Lưu báo cáo
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="border-blue-200">
        <CardHeader className="bg-blue-50">
          <CardTitle className="text-blue-700">Lịch sử bảo trì</CardTitle>
          <CardDescription>Danh sách các báo cáo bảo trì đã tạo.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mã BC</TableHead>
                  <TableHead>Thiết bị</TableHead>
                  <TableHead>Loại</TableHead>
                  <TableHead>Ngày</TableHead>
                  <TableHead>Kỹ thuật viên</TableHead>
                  <TableHead>Trạng thái</TableHead>
                  <TableHead>Chi phí</TableHead>
                  <TableHead>Mô tả</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {maintenanceRecords.map((record) => (
                  <TableRow key={record.id} className="hover:bg-blue-50/50">
                    <TableCell className="font-medium">{record.id}</TableCell>
                    <TableCell>{record.equipmentId}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{record.type}</Badge>
                    </TableCell>
                    <TableCell>{new Date(record.date).toLocaleDateString("vi-VN")}</TableCell>
                    <TableCell>{record.technician}</TableCell>
                    <TableCell>{getStatusBadge(record.status)}</TableCell>
                    <TableCell>{record.cost?.toLocaleString("vi-VN")} VND</TableCell>
                    <TableCell className="max-w-[300px] truncate">{record.description}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {maintenanceRecords.length === 0 && (
            <div className="text-center py-8 text-gray-500">Chưa có báo cáo bảo trì nào được tạo.</div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
