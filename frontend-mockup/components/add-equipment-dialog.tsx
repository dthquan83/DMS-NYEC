"use client"

import type React from "react"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { vi } from "date-fns/locale"
import { Plus, CalendarIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Equipment } from "@/types/equipment"

interface AddEquipmentDialogProps {
  onAddEquipment: (equipment: Equipment) => void
}

export default function AddEquipmentDialog({ onAddEquipment }: AddEquipmentDialogProps) {
  const [open, setOpen] = useState(false)
  const [installationDate, setInstallationDate] = useState<Date>()
  const [warrantyExpiry, setWarrantyExpiry] = useState<Date>()
  const [formData, setFormData] = useState({
    id: "",
    serialNumber: "",
    type: "" as Equipment["type"],
    model: "",
    manufacturer: "",
    location: "",
    address: "",
    customer: "",
    specifications: {
      voltage: "",
      power: "",
      dimensions: "",
      weight: "",
      operatingTemp: "",
    },
  })

  const handleInputChange = (field: string, value: string) => {
    if (field.startsWith("specifications.")) {
      const specField = field.replace("specifications.", "")
      setFormData((prev) => ({
        ...prev,
        specifications: {
          ...prev.specifications,
          [specField]: value,
        },
      }))
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newEquipment: Equipment = {
      ...formData,
      status: "operational",
      installationDate: installationDate?.toISOString() || "",
      warrantyExpiry: warrantyExpiry?.toISOString() || "",
      lastMaintenance: "",
      nextMaintenance: "",
      maintenanceHistory: [],
      documents: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    onAddEquipment(newEquipment)
    setOpen(false)

    // Reset form
    setFormData({
      id: "",
      serialNumber: "",
      type: "" as Equipment["type"],
      model: "",
      manufacturer: "",
      location: "",
      address: "",
      customer: "",
      specifications: {
        voltage: "",
        power: "",
        dimensions: "",
        weight: "",
        operatingTemp: "",
      },
    })
    setInstallationDate(undefined)
    setWarrantyExpiry(undefined)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white w-full sm:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Thêm thiết bị
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto w-[95vw] sm:w-full">
        <DialogHeader>
          <DialogTitle className="text-emerald-700">Thêm thiết bị mới</DialogTitle>
          <DialogDescription className="text-emerald-600">Nhập thông tin chi tiết của thiết bị mới</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <Tabs defaultValue="basic" className="space-y-6">
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 bg-emerald-50">
              <TabsTrigger value="basic" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
                Thông tin cơ bản
              </TabsTrigger>
              <TabsTrigger
                value="specifications"
                className="data-[state=active]:bg-white data-[state=active]:text-emerald-700"
              >
                Thông số kỹ thuật
              </TabsTrigger>
              <TabsTrigger value="scheduling" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
                Lịch trình
              </TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="id" className="text-emerald-700">
                    Mã thiết bị *
                  </Label>
                  <Input
                    id="id"
                    value={formData.id}
                    onChange={(e) => handleInputChange("id", e.target.value)}
                    placeholder="VD: ATM001"
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serialNumber" className="text-emerald-700">
                    Số serial *
                  </Label>
                  <Input
                    id="serialNumber"
                    value={formData.serialNumber}
                    onChange={(e) => handleInputChange("serialNumber", e.target.value)}
                    placeholder="VD: SN123456789"
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type" className="text-emerald-700">
                    Loại thiết bị *
                  </Label>
                  <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)} required>
                    <SelectTrigger className="border-emerald-200">
                      <SelectValue placeholder="Chọn loại thiết bị" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ATM">ATM</SelectItem>
                      <SelectItem value="CDM">CDM</SelectItem>
                      <SelectItem value="CRM">CRM</SelectItem>
                      <SelectItem value="Kiosk">Kiosk</SelectItem>
                      <SelectItem value="Other">Khác</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="model" className="text-emerald-700">
                    Model *
                  </Label>
                  <Input
                    id="model"
                    value={formData.model}
                    onChange={(e) => handleInputChange("model", e.target.value)}
                    placeholder="VD: NCR SelfServ 84"
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manufacturer" className="text-emerald-700">
                    Nhà sản xuất *
                  </Label>
                  <Input
                    id="manufacturer"
                    value={formData.manufacturer}
                    onChange={(e) => handleInputChange("manufacturer", e.target.value)}
                    placeholder="VD: NCR"
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customer" className="text-emerald-700">
                    Khách hàng *
                  </Label>
                  <Input
                    id="customer"
                    value={formData.customer}
                    onChange={(e) => handleInputChange("customer", e.target.value)}
                    placeholder="VD: VietcomBank"
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-emerald-700">
                    Địa điểm *
                  </Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    placeholder="VD: Chi nhánh Đống Đa"
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                    required
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="address" className="text-emerald-700">
                    Địa chỉ chi tiết
                  </Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    placeholder="VD: 123 Đường Láng, Đống Đa, Hà Nội"
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="specifications" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="voltage" className="text-emerald-700">
                    Điện áp
                  </Label>
                  <Input
                    id="voltage"
                    value={formData.specifications.voltage}
                    onChange={(e) => handleInputChange("specifications.voltage", e.target.value)}
                    placeholder="VD: 220V AC"
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="power" className="text-emerald-700">
                    Công suất
                  </Label>
                  <Input
                    id="power"
                    value={formData.specifications.power}
                    onChange={(e) => handleInputChange("specifications.power", e.target.value)}
                    placeholder="VD: 500W"
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dimensions" className="text-emerald-700">
                    Kích thước
                  </Label>
                  <Input
                    id="dimensions"
                    value={formData.specifications.dimensions}
                    onChange={(e) => handleInputChange("specifications.dimensions", e.target.value)}
                    placeholder="VD: 1400x800x600mm"
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight" className="text-emerald-700">
                    Trọng lượng
                  </Label>
                  <Input
                    id="weight"
                    value={formData.specifications.weight}
                    onChange={(e) => handleInputChange("specifications.weight", e.target.value)}
                    placeholder="VD: 250kg"
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="operatingTemp" className="text-emerald-700">
                    Nhiệt độ hoạt động
                  </Label>
                  <Input
                    id="operatingTemp"
                    value={formData.specifications.operatingTemp}
                    onChange={(e) => handleInputChange("specifications.operatingTemp", e.target.value)}
                    placeholder="VD: 10-40°C"
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="scheduling" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-emerald-700">Ngày lắp đặt</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal border-emerald-200",
                          !installationDate && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {installationDate ? (
                          format(installationDate, "dd/MM/yyyy", { locale: vi })
                        ) : (
                          <span>Chọn ngày lắp đặt</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={installationDate} onSelect={setInstallationDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label className="text-emerald-700">Hết hạn bảo hành</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal border-emerald-200",
                          !warrantyExpiry && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {warrantyExpiry ? (
                          format(warrantyExpiry, "dd/MM/yyyy", { locale: vi })
                        ) : (
                          <span>Chọn ngày hết hạn</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={warrantyExpiry} onSelect={setWarrantyExpiry} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex flex-col sm:flex-row sm:justify-end gap-2 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 w-full sm:w-auto order-2 sm:order-1"
            >
              Hủy
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white w-full sm:w-auto order-1 sm:order-2"
            >
              Thêm thiết bị
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
