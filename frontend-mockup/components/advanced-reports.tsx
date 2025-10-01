"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { FileText, AlertTriangle, CheckCircle, Clock, DollarSign, Search } from "lucide-react"

import ReportExport from "@/components/report-export"

// Mock data for charts
const equipmentStatusData = [
  { name: "Hoạt động", value: 45, color: "#10b981" },
  { name: "Bảo trì", value: 12, color: "#f59e0b" },
  { name: "Lỗi", value: 8, color: "#ef4444" },
  { name: "Offline", value: 3, color: "#6b7280" },
]

const maintenanceTrendData = [
  { month: "T1", preventive: 15, corrective: 8, emergency: 2 },
  { month: "T2", preventive: 18, corrective: 6, emergency: 1 },
  { month: "T3", preventive: 22, corrective: 10, emergency: 3 },
  { month: "T4", preventive: 20, corrective: 7, emergency: 2 },
  { month: "T5", preventive: 25, corrective: 9, emergency: 1 },
  { month: "T6", preventive: 28, corrective: 5, emergency: 2 },
]

const costAnalysisData = [
  { category: "Linh kiện", amount: 45000000, percentage: 35 },
  { category: "Nhân công", amount: 38000000, percentage: 30 },
  { category: "Vận chuyển", amount: 25000000, percentage: 20 },
  { category: "Khác", amount: 19000000, percentage: 15 },
]

const uptimeData = [
  { equipment: "ATM001", uptime: 98.5 },
  { equipment: "CDM002", uptime: 95.2 },
  { equipment: "CRM003", uptime: 92.8 },
  { equipment: "ATM004", uptime: 99.1 },
  { equipment: "CDM005", uptime: 96.7 },
]

export default function AdvancedReports() {
  const [selectedDateRange, setSelectedDateRange] = useState("")
  const [reportType, setReportType] = useState("overview")
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent">
            Báo cáo nâng cao bằng AI
          </h1>
          <p className="text-emerald-600">Phân tích và báo cáo chi tiết về hoạt động bảo trì</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <ReportExport />
          <Button className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white w-full sm:w-auto">
            <FileText className="w-4 h-4 mr-2" />
            Tạo báo cáo mới
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Label className="text-emerald-700">Khoảng thời gian</Label>
              <Input 
                type="date" 
                value={selectedDateRange} 
                onChange={(e) => setSelectedDateRange(e.target.value)} 
                className="border-emerald-200" 
              />
            </div>
            <div className="flex-1">
              <Label className="text-emerald-700">Loại báo cáo</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger className="border-emerald-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="overview">Tổng quan</SelectItem>
                  <SelectItem value="maintenance">Bảo trì</SelectItem>
                  <SelectItem value="cost">Chi phí</SelectItem>
                  <SelectItem value="performance">Hiệu suất</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1">
              <Label className="text-emerald-700">Tìm kiếm</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
                <Input
                  placeholder="Tìm kiếm..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="dashboard" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 bg-emerald-50">
          <TabsTrigger value="dashboard" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
            Dashboard
          </TabsTrigger>
          <TabsTrigger value="maintenance" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
            Bảo trì
          </TabsTrigger>
          <TabsTrigger value="performance" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
            Hiệu suất
          </TabsTrigger>
          <TabsTrigger value="cost" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
            Chi phí
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-100 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-emerald-700">96.8%</p>
                    <p className="text-sm text-emerald-600">Uptime trung bình</p>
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
                    <p className="text-2xl font-bold text-amber-700">2.4h</p>
                    <p className="text-sm text-emerald-600">Thời gian bảo trì TB</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-100 rounded-lg">
                    <DollarSign className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-emerald-700">127M</p>
                    <p className="text-sm text-emerald-600">Chi phí tháng này</p>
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
                    <p className="text-2xl font-bold text-red-700">8</p>
                    <p className="text-sm text-emerald-600">Sự cố khẩn cấp</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
              <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
                <CardTitle className="text-emerald-700">Trạng thái thiết bị</CardTitle>
                <CardDescription className="text-emerald-600">Phân bố trạng thái hiện tại</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={equipmentStatusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => {
                        if (!value) return name
                        const total = equipmentStatusData.reduce((sum, item) => sum + item.value, 0)
                        const percentage = ((value / total) * 100).toFixed(1)
                        return `${name} ${percentage}%`
                      }}
                      outerRadius="80%"
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {equipmentStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
              <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
                <CardTitle className="text-emerald-700">Xu hướng bảo trì</CardTitle>
                <CardDescription className="text-emerald-600">Số lượng công việc bảo trì theo tháng</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={maintenanceTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="preventive" stackId="a" fill="#10b981" name="Dự phòng" />
                    <Bar dataKey="corrective" stackId="a" fill="#f59e0b" name="Khắc phục" />
                    <Bar dataKey="emergency" stackId="a" fill="#ef4444" name="Khẩn cấp" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-6">
          <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
              <CardTitle className="text-emerald-700">Báo cáo bảo trì chi tiết</CardTitle>
              <CardDescription className="text-emerald-600">Thống kê các hoạt động bảo trì</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              {/* Desktop Table View */}
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow className="border-emerald-100">
                      <TableHead className="text-emerald-700">Thiết bị</TableHead>
                      <TableHead className="text-emerald-700">Loại bảo trì</TableHead>
                      <TableHead className="text-emerald-700">Ngày thực hiện</TableHead>
                      <TableHead className="text-emerald-700">Kỹ thuật viên</TableHead>
                      <TableHead className="text-emerald-700">Thời gian</TableHead>
                      <TableHead className="text-emerald-700">Trạng thái</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="hover:bg-emerald-50/50 border-emerald-100">
                      <TableCell className="font-medium text-emerald-900">ATM001</TableCell>
                      <TableCell>
                        <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">Dự phòng</Badge>
                      </TableCell>
                      <TableCell className="text-emerald-800">15/01/2024</TableCell>
                      <TableCell className="text-emerald-800">Nguyễn Văn A</TableCell>
                      <TableCell className="text-emerald-800">2.5h</TableCell>
                      <TableCell>
                        <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">Hoàn thành</Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-emerald-50/50 border-emerald-100">
                      <TableCell className="font-medium text-emerald-900">CDM002</TableCell>
                      <TableCell>
                        <Badge className="bg-amber-100 text-amber-800 border-amber-200">Khắc phục</Badge>
                      </TableCell>
                      <TableCell className="text-emerald-800">10/01/2024</TableCell>
                      <TableCell className="text-emerald-800">Trần Thị B</TableCell>
                      <TableCell className="text-emerald-800">1.8h</TableCell>
                      <TableCell>
                        <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">Hoàn thành</Badge>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden space-y-4">
                <Card className="border-emerald-200 bg-emerald-50/30">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-emerald-900">ATM001</h3>
                        <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 mt-1">Dự phòng</Badge>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">Hoàn thành</Badge>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="text-emerald-800">
                        <span className="font-medium">Ngày thực hiện:</span> 15/01/2024
                      </div>
                      <div className="text-emerald-800">
                        <span className="font-medium">Kỹ thuật viên:</span> Nguyễn Văn A
                      </div>
                      <div className="text-emerald-800">
                        <span className="font-medium">Thời gian:</span> 2.5h
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-emerald-200 bg-emerald-50/30">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-emerald-900">CDM002</h3>
                        <Badge className="bg-amber-100 text-amber-800 border-amber-200 mt-1">Khắc phục</Badge>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">Hoàn thành</Badge>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="text-emerald-800">
                        <span className="font-medium">Ngày thực hiện:</span> 10/01/2024
                      </div>
                      <div className="text-emerald-800">
                        <span className="font-medium">Kỹ thuật viên:</span> Trần Thị B
                      </div>
                      <div className="text-emerald-800">
                        <span className="font-medium">Thời gian:</span> 1.8h
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
              <CardTitle className="text-emerald-700">Hiệu suất thiết bị</CardTitle>
              <CardDescription className="text-emerald-600">Uptime và hiệu suất hoạt động</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={uptimeData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[90, 100]} />
                  <YAxis dataKey="equipment" type="category" />
                  <Tooltip formatter={(value) => [`${value}%`, "Uptime"]} />
                  <Bar dataKey="uptime" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cost" className="space-y-6">
          <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
              <CardTitle className="text-emerald-700">Phân tích chi phí</CardTitle>
              <CardDescription className="text-emerald-600">Chi phí bảo trì theo danh mục</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6">
                <div className="order-2 lg:order-1">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={costAnalysisData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ category, percentage }) => `${category} ${percentage}%`}
                        outerRadius="70%"
                        fill="#8884d8"
                        dataKey="amount"
                      >
                        {costAnalysisData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={`hsl(${200 + index * 30}, 70%, 50%)`} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${(value as number).toLocaleString("vi-VN")} VNĐ`, "Chi phí"]} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-4 order-1 lg:order-2">
                  {costAnalysisData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded-full flex-shrink-0"
                          style={{ backgroundColor: `hsl(${200 + index * 30}, 70%, 50%)` }}
                        />
                        <span className="font-medium text-emerald-900">{item.category}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-emerald-900">{item.amount.toLocaleString("vi-VN")} VNĐ</p>
                        <p className="text-sm text-emerald-600">{item.percentage}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
