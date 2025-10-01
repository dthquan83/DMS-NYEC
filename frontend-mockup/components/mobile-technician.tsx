"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  CheckCircle,
  Clock,
  MapPin,
  Wrench,
  Info,
  Camera,
  UploadCloud,
  Plus,
  Search,
  ArrowRight,
  XCircle,
  FileText,
} from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import type { Equipment, MaintenanceRecord, PartUsed } from "@/types/equipment"

export default function MobileTechnicianInterface() {
  const [activeTab, setActiveTab] = useState("tasks") // 'tasks' or 'equipment'
  const [selectedTask, setSelectedTask] = useState<MaintenanceRecord | null>(null)
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null)

  // Mock data for technician's tasks
  const [tasks, setTasks] = useState<MaintenanceRecord[]>([
    {
      id: "MR001",
      equipmentId: "ATM001",
      type: "PM",
      date: "2024-05-15",
      technician: "Nguyễn Văn A",
      duration: 120,
      status: "scheduled",
      description: "Bảo trì định kỳ Q2/2024",
      partsUsed: [],
      issues: [],
      photos: [],
      cost: 0,
      notes: "",
    },
    {
      id: "MR002",
      equipmentId: "CDM002",
      type: "CM",
      date: "2024-05-16",
      technician: "Nguyễn Văn A",
      duration: 180,
      status: "in-progress",
      description: "Sửa chữa lỗi kẹt tiền",
      partsUsed: [{ partId: "P001", partName: "Bánh xe stripper", quantity: 1, unitPrice: 250000 }],
      issues: ["Kẹt tiền ở khay 2"],
      photos: [],
      cost: 250000,
      notes: "Đang chờ phụ tùng thay thế.",
    },
    {
      id: "MR003",
      equipmentId: "CRM003",
      type: "PM",
      date: "2024-05-14",
      technician: "Nguyễn Văn A",
      duration: 90,
      status: "completed",
      description: "Bảo trì định kỳ Q2/2024",
      partsUsed: [],
      issues: [],
      photos: [],
      cost: 0,
      notes: "Hoàn thành tốt.",
    },
  ])

  // Mock equipment data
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
  ]

  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.equipmentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || task.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const filteredEquipment = mockEquipment.filter(
    (eq) =>
      eq.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.model.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleUpdateTask = (updatedTask: MaintenanceRecord) => {
    setTasks((prev) => prev.map((task) => (task.id === updatedTask.id ? updatedTask : task)))
    toast({
      title: "Cập nhật công việc thành công",
      description: `Công việc ${updatedTask.id} đã được cập nhật.`,
    })
    setSelectedTask(null) // Close detail view after update
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "scheduled":
        return <Badge className="bg-blue-100 text-blue-800">Đã lên lịch</Badge>
      case "in-progress":
        return <Badge className="bg-yellow-100 text-yellow-800">Đang tiến hành</Badge>
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Hoàn thành</Badge>
      case "cancelled":
        return <Badge variant="destructive">Đã hủy</Badge>
      default:
        return <Badge variant="outline">Không xác định</Badge>
    }
  }

  if (selectedTask) {
    return (
      <TaskDetail
        task={selectedTask}
        onUpdate={handleUpdateTask}
        onClose={() => setSelectedTask(null)}
        mockEquipment={mockEquipment}
      />
    )
  }

  if (selectedEquipment) {
    return <EquipmentDetailMobile equipment={selectedEquipment} onClose={() => setSelectedEquipment(null)} />
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-blue-700">Giao diện kỹ thuật viên</h1>
          <p className="text-blue-600">Quản lý công việc và thiết bị tại hiện trường.</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={activeTab === "tasks" ? "default" : "outline"}
            onClick={() => setActiveTab("tasks")}
            className={activeTab === "tasks" ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-700 hover:bg-blue-100"}
          >
            <Wrench className="mr-2 h-4 w-4" /> Công việc của tôi
          </Button>
          <Button
            variant={activeTab === "equipment" ? "default" : "outline"}
            onClick={() => setActiveTab("equipment")}
            className={
              activeTab === "equipment" ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-700 hover:bg-blue-100"
            }
          >
            <Info className="mr-2 h-4 w-4" /> Thông tin thiết bị
          </Button>
        </div>
      </div>

      <Card className="border-blue-200">
        <CardHeader className="bg-blue-50">
          <CardTitle className="text-blue-700">
            {activeTab === "tasks" ? "Danh sách công việc" : "Tìm kiếm thiết bị"}
          </CardTitle>
          <CardDescription>
            {activeTab === "tasks"
              ? `Bạn có ${filteredTasks.length} công việc.`
              : `Tìm kiếm thông tin chi tiết về thiết bị.`}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder={activeTab === "tasks" ? "Tìm kiếm công việc..." : "Tìm kiếm thiết bị..."}
                className="pl-10 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            {activeTab === "tasks" && (
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Lọc theo trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả trạng thái</SelectItem>
                  <SelectItem value="scheduled">Đã lên lịch</SelectItem>
                  <SelectItem value="in-progress">Đang tiến hành</SelectItem>
                  <SelectItem value="completed">Hoàn thành</SelectItem>
                  <SelectItem value="cancelled">Đã hủy</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>

          {activeTab === "tasks" ? (
            <div className="space-y-4">
              {filteredTasks.length === 0 ? (
                <div className="text-center py-8 text-gray-500">Không có công việc nào.</div>
              ) : (
                filteredTasks.map((task) => (
                  <Card key={task.id} className="border-blue-100 shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-blue-700">{task.description}</h3>
                        {getStatusBadge(task.status)}
                      </div>
                      <p className="text-sm text-gray-600 flex items-center gap-1 mb-1">
                        <Wrench className="w-4 h-4" /> Thiết bị: {task.equipmentId}
                      </p>
                      <p className="text-sm text-gray-600 flex items-center gap-1 mb-1">
                        <Clock className="w-4 h-4" /> Ngày: {new Date(task.date).toLocaleDateString("vi-VN")}
                      </p>
                      <p className="text-sm text-gray-600 flex items-center gap-1">
                        <MapPin className="w-4 h-4" /> Vị trí:{" "}
                        {mockEquipment.find((eq) => eq.id === task.equipmentId)?.location || "N/A"}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-3 w-full bg-blue-50 text-blue-700 hover:bg-blue-100"
                        onClick={() => setSelectedTask(task)}
                      >
                        Chi tiết & Cập nhật <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredEquipment.length === 0 ? (
                <div className="text-center py-8 text-gray-500">Không tìm thấy thiết bị nào.</div>
              ) : (
                filteredEquipment.map((eq) => (
                  <Card key={eq.id} className="border-blue-100 shadow-sm">
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-blue-700 mb-2">
                        {eq.id} - {eq.model}
                      </h3>
                      <p className="text-sm text-gray-600 flex items-center gap-1 mb-1">
                        <MapPin className="w-4 h-4" /> Vị trí: {eq.location}
                      </p>
                      <p className="text-sm text-gray-600 flex items-center gap-1">
                        <Info className="w-4 h-4" /> Trạng thái: {getStatusBadge(eq.status)}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-3 w-full bg-blue-50 text-blue-700 hover:bg-blue-100"
                        onClick={() => setSelectedEquipment(eq)}
                      >
                        Xem chi tiết <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

interface TaskDetailProps {
  task: MaintenanceRecord
  onUpdate: (updatedTask: MaintenanceRecord) => void
  onClose: () => void
  mockEquipment: Equipment[]
}

function TaskDetail({ task, onUpdate, onClose, mockEquipment }: TaskDetailProps) {
  const [currentTask, setCurrentTask] = useState<MaintenanceRecord>(task)
  const [newPart, setNewPart] = useState<PartUsed>({ partId: "", partName: "", quantity: 0, unitPrice: 0 })
  const [newIssue, setNewIssue] = useState("")
  const [newPhoto, setNewPhoto] = useState<File | null>(null)

  const equipment = mockEquipment.find((eq) => eq.id === currentTask.equipmentId)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target
    setCurrentTask((prev) => ({ ...prev, [id]: value }))
  }

  const handleNumberInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setCurrentTask((prev) => ({ ...prev, [id]: Number.parseFloat(value) || 0 }))
  }

  const handleAddPart = () => {
    if (newPart.partName && newPart.quantity > 0 && newPart.unitPrice >= 0) {
      const updatedParts = [...(currentTask.partsUsed || []), { ...newPart, partId: `P${Date.now()}` }]
      const updatedCost = (currentTask.cost || 0) + newPart.quantity * newPart.unitPrice
      setCurrentTask((prev) => ({ ...prev, partsUsed: updatedParts, cost: updatedCost }))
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
    const removedPart = currentTask.partsUsed?.[index]
    if (removedPart) {
      const updatedParts = currentTask.partsUsed?.filter((_, i) => i !== index)
      const updatedCost = (currentTask.cost || 0) - removedPart.quantity * removedPart.unitPrice
      setCurrentTask((prev) => ({ ...prev, partsUsed: updatedParts, cost: updatedCost }))
    }
  }

  const handleAddIssue = () => {
    if (newIssue.trim()) {
      setCurrentTask((prev) => ({
        ...prev,
        issues: [...(prev.issues || []), newIssue.trim()],
      }))
      setNewIssue("")
    }
  }

  const handleRemoveIssue = (index: number) => {
    setCurrentTask((prev) => ({
      ...prev,
      issues: prev.issues?.filter((_, i) => i !== index),
    }))
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      // Simulate upload and get URL
      const reader = new FileReader()
      reader.onloadend = () => {
        setCurrentTask((prev) => ({
          ...prev,
          photos: [...(prev.photos || []), reader.result as string],
        }))
        toast({ title: "Ảnh đã tải lên", description: "Ảnh đã được thêm vào báo cáo." })
      }
      reader.readAsDataURL(file)
      setNewPhoto(null) // Reset input
    }
  }

  const handleSave = () => {
    onUpdate(currentTask)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "scheduled":
        return <Badge className="bg-blue-100 text-blue-800">Đã lên lịch</Badge>
      case "in-progress":
        return <Badge className="bg-yellow-100 text-yellow-800">Đang tiến hành</Badge>
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Hoàn thành</Badge>
      case "cancelled":
        return <Badge variant="destructive">Đã hủy</Badge>
      default:
        return <Badge variant="outline">Không xác định</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-700">Chi tiết công việc: {currentTask.id}</h1>
        <Button variant="outline" onClick={onClose}>
          Đóng
        </Button>
      </div>

      <Card className="border-blue-200">
        <CardHeader className="bg-blue-50">
          <CardTitle className="text-blue-700">Thông tin công việc</CardTitle>
          <CardDescription>Cập nhật trạng thái và chi tiết công việc.</CardDescription>
        </CardHeader>
        <CardContent className="p-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="equipmentId">Thiết bị</Label>
              <Input id="equipmentId" value={currentTask.equipmentId} readOnly className="bg-gray-100" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Loại bảo trì</Label>
              <Select
                value={currentTask.type}
                onValueChange={(value) =>
                  setCurrentTask((prev) => ({ ...prev, type: value as MaintenanceRecord["type"] }))
                }
              >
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
              <Input id="date" type="date" value={currentTask.date} onChange={handleInputChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="technician">Kỹ thuật viên</Label>
              <Input id="technician" value={currentTask.technician} onChange={handleInputChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Thời lượng (phút)</Label>
              <Input id="duration" type="number" value={currentTask.duration} onChange={handleNumberInputChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Trạng thái</Label>
              <Select
                value={currentTask.status}
                onValueChange={(value) =>
                  setCurrentTask((prev) => ({ ...prev, status: value as MaintenanceRecord["status"] }))
                }
              >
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
            <div className="space-y-2">
              <Label htmlFor="description">Mô tả công việc</Label>
              <Textarea id="description" value={currentTask.description} onChange={handleInputChange} rows={3} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Ghi chú</Label>
              <Textarea id="notes" value={currentTask.notes} onChange={handleInputChange} rows={2} />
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
                  onChange={(e) => setNewPart((prev) => ({ ...prev, quantity: Number.parseInt(e.target.value) || 0 }))}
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
              {currentTask.partsUsed && currentTask.partsUsed.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {currentTask.partsUsed.map((part, index) => (
                    <li
                      key={index}
                      className="flex items-center justify-between text-sm text-gray-700 bg-gray-50 p-2 rounded-md"
                    >
                      <span>
                        {part.partName} (x{part.quantity}) - {part.unitPrice.toLocaleString("vi-VN")} VND
                      </span>
                      <Button type="button" variant="ghost" size="sm" onClick={() => handleRemovePart(index)}>
                        <XCircle className="w-4 h-4" />
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
              <p className="text-sm font-medium text-gray-800 mt-2">
                Tổng chi phí phụ tùng: {currentTask.cost?.toLocaleString("vi-VN") || 0} VND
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
              {currentTask.issues && currentTask.issues.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {currentTask.issues.map((issue, index) => (
                    <li
                      key={index}
                      className="flex items-center justify-between text-sm text-gray-700 bg-gray-50 p-2 rounded-md"
                    >
                      <span>{issue}</span>
                      <Button type="button" variant="ghost" size="sm" onClick={() => handleRemoveIssue(index)}>
                        <XCircle className="w-4 h-4" />
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="space-y-2">
              <Label>Tải lên ảnh/tài liệu</Label>
              <div className="flex items-center gap-2">
                <Input type="file" accept="image/*" onChange={handlePhotoUpload} className="flex-1" />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => {
                    /* Trigger file input click */
                  }}
                >
                  <Camera className="w-4 h-4" />
                </Button>
              </div>
              {currentTask.photos && currentTask.photos.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {currentTask.photos.map((photoUrl, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                      <UploadCloud className="w-3 h-3" />
                      <span>Ảnh {index + 1}</span>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        </CardContent>
        <div className="flex justify-end p-4 border-t border-blue-100">
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white">
            <CheckCircle className="mr-2 h-4 w-4" /> Lưu thay đổi
          </Button>
        </div>
      </Card>

      {equipment && (
        <Card className="border-blue-200">
          <CardHeader className="bg-blue-50">
            <CardTitle className="text-blue-700">Thông tin thiết bị</CardTitle>
            <CardDescription>Chi tiết về thiết bị liên quan đến công việc này.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 space-y-2">
            <p className="text-sm text-gray-700">
              <span className="font-medium">ID:</span> {equipment.id}
            </p>
            <p className="text-sm text-gray-700">
              <span className="font-medium">Loại:</span> {equipment.type}
            </p>
            <p className="text-sm text-gray-700">
              <span className="font-medium">Model:</span> {equipment.model}
            </p>
            <p className="text-sm text-gray-700">
              <span className="font-medium">Địa điểm:</span> {equipment.location}
            </p>
            <p className="text-sm text-gray-700">
              <span className="font-medium">Trạng thái:</span> {getStatusBadge(equipment.status)}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

interface EquipmentDetailMobileProps {
  equipment: Equipment
  onClose: () => void
}

function EquipmentDetailMobile({ equipment, onClose }: EquipmentDetailMobileProps) {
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-700">Chi tiết thiết bị: {equipment.id}</h1>
        <Button variant="outline" onClick={onClose}>
          Đóng
        </Button>
      </div>

      <Card className="border-blue-200">
        <CardHeader className="bg-blue-50">
          <CardTitle className="text-blue-700">{equipment.model}</CardTitle>
          <CardDescription>Thông tin chi tiết về thiết bị.</CardDescription>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-sm text-gray-700">
                <span className="font-medium">Serial:</span> {equipment.serialNumber}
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
            <div className="space-y-2">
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

          <h3 className="text-lg font-semibold text-blue-700 mt-4 mb-2">Thông số kỹ thuật</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

          <h3 className="text-lg font-semibold text-blue-700 mt-4 mb-2">Tài liệu</h3>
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
        </CardContent>
      </Card>
    </div>
  )
}
