"use client"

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
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { DateRangePicker } from "@/components/ui/date-range-picker"
import { Download, FileText, FileSpreadsheet, FileImage } from "lucide-react"

export default function ReportExport() {
  const [open, setOpen] = useState(false)
  const [exportFormat, setExportFormat] = useState("pdf")
  const [reportType, setReportType] = useState("overview")
  const [dateRange, setDateRange] = useState<any>(undefined)
  const [includeCharts, setIncludeCharts] = useState(true)
  const [includeDetails, setIncludeDetails] = useState(true)

  const handleExport = () => {
    // Export logic here
    console.log("Exporting report:", {
      format: exportFormat,
      type: reportType,
      dateRange,
      includeCharts,
      includeDetails,
    })
    setOpen(false)
  }

  const getFormatIcon = (format: string) => {
    switch (format) {
      case "pdf":
        return <FileText className="w-4 h-4" />
      case "excel":
        return <FileSpreadsheet className="w-4 h-4" />
      case "png":
        return <FileImage className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 bg-transparent w-full sm:w-auto">
          <Download className="w-4 h-4 mr-2" />
          Xuất báo cáo
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md w-[95vw] sm:w-full">
        <DialogHeader>
          <DialogTitle className="text-emerald-700">Xuất báo cáo</DialogTitle>
          <DialogDescription className="text-emerald-600">Chọn định dạng và nội dung báo cáo cần xuất</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-emerald-700">Loại báo cáo</Label>
            <Select value={reportType} onValueChange={setReportType}>
              <SelectTrigger className="border-emerald-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="overview">Tổng quan</SelectItem>
                <SelectItem value="maintenance">Bảo trì</SelectItem>
                <SelectItem value="equipment">Thiết bị</SelectItem>
                <SelectItem value="cost">Chi phí</SelectItem>
                <SelectItem value="performance">Hiệu suất</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-emerald-700">Định dạng</Label>
            <Select value={exportFormat} onValueChange={setExportFormat}>
              <SelectTrigger className="border-emerald-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    PDF
                  </div>
                </SelectItem>
                <SelectItem value="excel">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4" />
                    Excel
                  </div>
                </SelectItem>
                <SelectItem value="png">
                  <div className="flex items-center gap-2">
                    <FileImage className="w-4 h-4" />
                    PNG
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-emerald-700">Khoảng thời gian</Label>
            <DateRangePicker date={dateRange} setDate={setDateRange} className="border-emerald-200" />
          </div>

          <div className="space-y-3">
            <Label className="text-emerald-700">Tùy chọn nội dung</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="includeCharts" checked={includeCharts} onCheckedChange={(checked) => setIncludeCharts(checked === true)} />
                <Label htmlFor="includeCharts" className="text-sm text-emerald-700">
                  Bao gồm biểu đồ
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="includeDetails" checked={includeDetails} onCheckedChange={(checked) => setIncludeDetails(checked === true)} />
                <Label htmlFor="includeDetails" className="text-sm text-emerald-700">
                  Bao gồm chi tiết
                </Label>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-end gap-2 mt-6">
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 w-full sm:w-auto order-2 sm:order-1"
          >
            Hủy
          </Button>
          <Button
            onClick={handleExport}
            className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white w-full sm:w-auto order-1 sm:order-2"
          >
            {getFormatIcon(exportFormat)}
            <span className="ml-2">Xuất báo cáo</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
