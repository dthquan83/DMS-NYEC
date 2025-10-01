"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  CalendarIcon,
  Clock,
  User,
  AlertTriangle,
  CheckCircle,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
} from "lucide-react"

import type { Schedule } from "@/types/equipment"

// Mock schedule data
const mockSchedules: Schedule[] = [
  {
    id: "SCH001",
    equipmentId: "ATM001",
    equipmentName: "ATM NCR SelfServ 84 - Đống Đa",
    type: "maintenance",
    scheduledDate: "2024-02-15T09:00:00Z",
    estimatedDuration: 120,
    assignedTechnician: "Nguyễn Văn A",
    priority: "medium",
    status: "scheduled",
    description: "Bảo trì định kỳ Q1/2024",
    createdAt: "2024-01-15T08:00:00Z",
    updatedAt: "2024-01-15T08:00:00Z",
  },
  {
    id: "SCH002",
    equipmentId: "CDM002",
    equipmentName: "CDM Wincor Nixdorf - Cầu Giấy",
    type: "repair",
    scheduledDate: "2024-02-10T14:00:00Z",
    estimatedDuration: 180,
    assignedTechnician: "Trần Thị B",
    priority: "high",
    status: "in-progress",
    description: "Sửa chữa lỗi kẹt tiền",
    notes: "Cần thay thế sensor AFD",
    createdAt: "2024-01-10T10:00:00Z",
    updatedAt: "2024-02-10T14:00:00Z",
  },
  {
    id: "SCH003",
    equipmentId: "CRM003",
    equipmentName: "CRM Diebold Nixdorf - Ba Đình",
    type: "inspection",
    scheduledDate: "2024-02-20T10:30:00Z",
    estimatedDuration: 60,
    assignedTechnician: "Lê Văn C",
    priority: "low",
    status: "completed",
    description: "Kiểm tra định kỳ hàng tháng",
    createdAt: "2024-01-20T09:00:00Z",
    updatedAt: "2024-02-20T11:30:00Z",
  },
]

export default function SchedulingSystem() {
  const [schedules, setSchedules] = useState<Schedule[]>(mockSchedules)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "scheduled":
        return <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">Đã lên lịch</Badge>
      case "in-progress":
        return <Badge className="bg-amber-100 text-amber-800 border-amber-200">Đang thực hiện</Badge>
      case "completed":
        return <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">Hoàn thành</Badge>
      case "cancelled":
        return <Badge className="bg-red-100 text-red-800 border-red-200">Đã hủy</Badge>
      case "rescheduled":
        return <Badge className="bg-purple-100 text-purple-800 border-purple-200">Dời lịch</Badge>
      default:
        return <Badge variant="outline">Không xác định</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "urgent":
        return <Badge className="bg-red-100 text-red-800 border-red-200">Khẩn cấp</Badge>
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "maintenance":
        return <CheckCircle className="w-4 h-4 text-emerald-600" />
      case "repair":
        return <AlertTriangle className="w-4 h-4 text-red-600" />
      case "inspection":
        return <Eye className="w-4 h-4 text-emerald-600" />
      default:
        return <Clock className="w-4 h-4 text-gray-600" />
    }
  }

  const filteredSchedules = schedules.filter((schedule) => {
    const matchesSearch =
      schedule.equipmentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      schedule.assignedTechnician.toLowerCase().includes(searchTerm.toLowerCase()) ||
      schedule.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || schedule.status === statusFilter
    const matchesPriority = priorityFilter === "all" || schedule.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority
  })

  const stats = {
    totalSchedules: schedules.length,
    scheduled: schedules.filter((s) => s.status === "scheduled").length,
    inProgress: schedules.filter((s) => s.status === "in-progress").length,
    completed: schedules.filter((s) => s.status === "completed").length,
    urgent: schedules.filter((s) => s.priority === "urgent").length,
  }

  const todaySchedules = schedules.filter((schedule) => {
    const scheduleDate = new Date(schedule.scheduledDate)
    const today = new Date()
    return scheduleDate.toDateString() === today.toDateString()
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent">
            Lịch trình bảo trì
          </h1>
          <p className="text-emerald-600">Quản lý và theo dõi lịch trình bảo trì thiết bị</p>
        </div>
        <Button className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white w-full sm:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Tạo lịch trình mới
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <CalendarIcon className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-900">{stats.totalSchedules}</p>
                <p className="text-sm text-emerald-600">Tổng lịch trình</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-700">{stats.scheduled}</p>
                <p className="text-sm text-emerald-600">Đã lên lịch</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-lg">
                <User className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-700">{stats.inProgress}</p>
                <p className="text-sm text-emerald-600">Đang thực hiện</p>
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
                <p className="text-2xl font-bold text-emerald-700">{stats.completed}</p>
                <p className="text-sm text-emerald-600">Hoàn thành</p>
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
                <p className="text-2xl font-bold text-red-700">{stats.urgent}</p>
                <p className="text-sm text-emerald-600">Khẩn cấp</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="list" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-emerald-50">
          <TabsTrigger value="list" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
            Danh sách
          </TabsTrigger>
          <TabsTrigger value="calendar" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
            Lịch
          </TabsTrigger>
          <TabsTrigger value="today" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
            Hôm nay
          </TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-6">
          {/* Filters */}
          <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
                  <Input
                    placeholder="Tìm kiếm theo thiết bị, kỹ thuật viên, mô tả..."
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
                    <SelectItem value="scheduled">Đã lên lịch</SelectItem>
                    <SelectItem value="in-progress">Đang thực hiện</SelectItem>
                    <SelectItem value="completed">Hoàn thành</SelectItem>
                    <SelectItem value="cancelled">Đã hủy</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-full sm:w-[180px] border-emerald-200">
                    <SelectValue placeholder="Độ ưu tiên" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả mức độ</SelectItem>
                    <SelectItem value="urgent">Khẩn cấp</SelectItem>
                    <SelectItem value="high">Cao</SelectItem>
                    <SelectItem value="medium">Trung bình</SelectItem>
                    <SelectItem value="low">Thấp</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Schedule Table */}
          <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
              <CardTitle className="text-emerald-700">Danh sách lịch trình</CardTitle>
              <CardDescription className="text-emerald-600">
                Tổng cộng {filteredSchedules.length} lịch trình
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              {/* Desktop Table View */}
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow className="border-emerald-100">
                      <TableHead className="text-emerald-700">Thiết bị</TableHead>
                      <TableHead className="text-emerald-700">Loại</TableHead>
                      <TableHead className="text-emerald-700">Thời gian</TableHead>
                      <TableHead className="text-emerald-700">Kỹ thuật viên</TableHead>
                      <TableHead className="text-emerald-700">Độ ưu tiên</TableHead>
                      <TableHead className="text-emerald-700">Trạng thái</TableHead>
                      <TableHead className="text-emerald-700">Thao tác</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSchedules.map((schedule) => (
                      <TableRow key={schedule.id} className="hover:bg-emerald-50/50 border-emerald-100">
                        <TableCell>
                          <div>
                            <p className="font-medium text-emerald-900">{schedule.equipmentName}</p>
                            <p className="text-sm text-emerald-600 truncate max-w-[200px]">{schedule.description}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getTypeIcon(schedule.type)}
                            <span className="text-emerald-800 capitalize">{schedule.type}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-emerald-800">
                          <div className="flex flex-col">
                            <span>{new Date(schedule.scheduledDate).toLocaleDateString("vi-VN")}</span>
                            <span className="text-sm text-emerald-500">
                              {new Date(schedule.scheduledDate).toLocaleTimeString("vi-VN", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-emerald-800">{schedule.assignedTechnician}</TableCell>
                        <TableCell>{getPriorityBadge(schedule.priority)}</TableCell>
                        <TableCell>{getStatusBadge(schedule.status)}</TableCell>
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
                                <CalendarIcon className="w-4 h-4 mr-2" />
                                Dời lịch
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Hủy lịch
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
                {filteredSchedules.map((schedule) => (
                  <Card key={schedule.id} className="border-emerald-200 bg-emerald-50/30">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-emerald-900">{schedule.equipmentName}</h3>
                          <p className="text-sm text-emerald-600 mt-1">{schedule.description}</p>
                          <div className="flex items-center gap-2 mt-2">
                            {getTypeIcon(schedule.type)}
                            <span className="text-emerald-800 capitalize text-sm">{schedule.type}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusBadge(schedule.status)}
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
                                <CalendarIcon className="w-4 h-4 mr-2" />
                                Dời lịch
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Hủy lịch
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-emerald-800">
                            <span className="font-medium">Thời gian:</span>
                            <div className="text-xs">
                              {new Date(schedule.scheduledDate).toLocaleDateString("vi-VN")}
                              <br />
                              {new Date(schedule.scheduledDate).toLocaleTimeString("vi-VN", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </div>
                          </div>
                          <div className="text-emerald-800">
                            <span className="font-medium">Độ ưu tiên:</span>
                            <div className="mt-1">{getPriorityBadge(schedule.priority)}</div>
                          </div>
                        </div>
                        <div className="text-emerald-800">
                          <span className="font-medium">Kỹ thuật viên:</span> {schedule.assignedTechnician}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-6">
          <div className="flex flex-col lg:grid lg:grid-cols-3 gap-6">
            <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
              <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
                <CardTitle className="text-emerald-700">Lịch</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border-emerald-200"
                />
              </CardContent>
            </Card>
            <Card className="lg:col-span-2 border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
              <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
                <CardTitle className="text-emerald-700">
                  Lịch trình ngày {selectedDate?.toLocaleDateString("vi-VN")}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {schedules
                    .filter((schedule) => {
                      if (!selectedDate) return false
                      const scheduleDate = new Date(schedule.scheduledDate)
                      return scheduleDate.toDateString() === selectedDate.toDateString()
                    })
                    .map((schedule) => (
                      <div key={schedule.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-emerald-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          {getTypeIcon(schedule.type)}
                          <span className="font-medium text-emerald-900">
                            {new Date(schedule.scheduledDate).toLocaleTimeString("vi-VN", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-emerald-900">{schedule.equipmentName}</p>
                          <p className="text-sm text-emerald-600">{schedule.description}</p>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          {getPriorityBadge(schedule.priority)}
                          {getStatusBadge(schedule.status)}
                        </div>
                      </div>
                    ))}
                  {schedules.filter((schedule) => {
                    if (!selectedDate) return false
                    const scheduleDate = new Date(schedule.scheduledDate)
                    return scheduleDate.toDateString() === selectedDate.toDateString()
                  }).length === 0 && (
                    <p className="text-center text-emerald-600 py-8">Không có lịch trình nào trong ngày này</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="today" className="space-y-6">
          <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
              <CardTitle className="text-emerald-700">Lịch trình hôm nay</CardTitle>
              <CardDescription className="text-emerald-600">
                {todaySchedules.length} lịch trình được lên kế hoạch cho hôm nay
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {todaySchedules.map((schedule) => (
                  <div key={schedule.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-emerald-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      {getTypeIcon(schedule.type)}
                      <span className="font-medium text-emerald-900">
                        {new Date(schedule.scheduledDate).toLocaleTimeString("vi-VN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-emerald-900">{schedule.equipmentName}</p>
                      <p className="text-sm text-emerald-600">{schedule.description}</p>
                      <p className="text-sm text-emerald-500">Kỹ thuật viên: {schedule.assignedTechnician}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {getPriorityBadge(schedule.priority)}
                      {getStatusBadge(schedule.status)}
                    </div>
                  </div>
                ))}
                {todaySchedules.length === 0 && (
                  <p className="text-center text-emerald-600 py-8">Không có lịch trình nào cho hôm nay</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
