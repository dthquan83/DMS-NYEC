"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { UploadCloud, FileText, X, Loader2 } from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import type { Equipment } from "@/types/equipment"

interface EquipmentImportProps {
  onImport: (equipment: Equipment[]) => void
}

export default function EquipmentImport({ onImport }: EquipmentImportProps) {
  const [open, setOpen] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 1) {
      setError("Chỉ được phép tải lên một tệp mỗi lần.")
      setFile(null)
      return
    }
    const uploadedFile = acceptedFiles[0]
    if (uploadedFile && uploadedFile.type !== "text/csv") {
      setError("Chỉ chấp nhận tệp CSV.")
      setFile(null)
      return
    }
    setFile(uploadedFile)
    setError(null)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop })

  const handleRemoveFile = () => {
    setFile(null)
    setError(null)
  }

  const parseCSV = (csvText: string): Equipment[] => {
    const lines = csvText.split("\n").filter((line) => line.trim() !== "")
    if (lines.length === 0) return []

    const headers = lines[0].split(",").map((h) => h.trim())
    const data = lines.slice(1).map((line) => {
      const values = line.split(",").map((v) => v.trim())
      const obj: { [key: string]: string } = {}
      headers.forEach((header, index) => {
        obj[header] = values[index]
      })

      // Basic mapping and type conversion for mock data
      return {
        id: obj.id || `EQ${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        serialNumber: obj.serialNumber || "",
        type: obj.type || "Unknown",
        model: obj.model || "Unknown",
        manufacturer: obj.manufacturer || "Unknown",
        location: obj.location || "Unknown",
        address: obj.address || "",
        status: (obj.status as any) || "operational", // Cast to known status or default
        customer: obj.customer || "",
        installationDate: obj.installationDate || new Date().toISOString().split("T")[0],
        warrantyExpiry:
          obj.warrantyExpiry || new Date(Date.now() + 3 * 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        lastMaintenance: obj.lastMaintenance || new Date().toISOString().split("T")[0],
        nextMaintenance:
          obj.nextMaintenance || new Date(Date.now() + 3 * 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        specifications: {
          voltage: obj.voltage || "N/A",
          power: obj.power || "N/A",
          dimensions: obj.dimensions || "N/A",
          weight: obj.weight || "N/A",
          operatingTemp: obj.operatingTemp || "N/A",
        },
        maintenanceHistory: [],
        documents: [],
        createdAt: obj.createdAt || new Date().toISOString(),
        updatedAt: obj.updatedAt || new Date().toISOString(),
      } as Equipment
    })
    return data
  }

  const handleImport = async () => {
    if (!file) {
      setError("Vui lòng chọn một tệp CSV để nhập.")
      return
    }

    setUploading(true)
    setProgress(0)
    setError(null)

    try {
      const reader = new FileReader()
      reader.onload = async (e) => {
        const text = e.target?.result as string
        try {
          const importedData = parseCSV(text)
          if (importedData.length === 0) {
            setError("Tệp CSV trống hoặc không có dữ liệu hợp lệ.")
            setUploading(false)
            return
          }

          // Simulate upload progress
          for (let p = 0; p <= 100; p += 10) {
            await new Promise((resolve) => setTimeout(resolve, 100))
            setProgress(p)
          }

          onImport(importedData)
          toast({
            title: "Nhập thiết bị thành công",
            description: `${importedData.length} thiết bị đã được nhập từ tệp CSV.`,
          })
          setFile(null)
          setOpen(false)
        } catch (parseError) {
          setError(`Lỗi phân tích tệp CSV: ${(parseError as Error).message}`)
        } finally {
          setUploading(false)
        }
      }
      reader.readAsText(file)
    } catch (err) {
      setError(`Lỗi đọc tệp: ${(err as Error).message}`)
      setUploading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="bg-blue-50 text-blue-700 hover:bg-blue-100">
          <UploadCloud className="mr-2 h-4 w-4" /> Nhập thiết bị
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Nhập thiết bị từ CSV</DialogTitle>
          <DialogDescription>Kéo và thả tệp CSV của bạn vào đây hoặc nhấp để chọn.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div
            {...getRootProps()}
            className="border border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
          >
            <input {...getInputProps()} />
            {isDragActive ? (
              <p className="text-gray-600">Thả tệp vào đây...</p>
            ) : (
              <div className="flex flex-col items-center justify-center gap-2">
                <UploadCloud className="w-8 h-8 text-gray-500" />
                <p className="text-gray-600">
                  Kéo và thả tệp CSV vào đây, hoặc <span className="text-blue-600 font-medium">nhấn để chọn tệp</span>
                </p>
                <p className="text-sm text-gray-500">Chỉ chấp nhận tệp .csv</p>
              </div>
            )}
          </div>

          {file && (
            <div className="flex items-center justify-between bg-white p-3 rounded-md shadow-sm border border-gray-100">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-800">{file.name}</span>
                <span className="text-xs text-gray-500">({(file.size / 1024).toFixed(2)} KB)</span>
              </div>
              <Button variant="ghost" size="sm" onClick={handleRemoveFile} className="text-gray-400 hover:text-red-500">
                <X className="w-4 h-4" />
              </Button>
            </div>
          )}

          {uploading && (
            <div className="mt-2">
              <Progress value={progress} className="w-full" />
              <p className="text-sm text-gray-600 mt-2">Đang tải lên... {progress.toFixed(0)}%</p>
            </div>
          )}

          {error && <p className="text-sm text-red-500 text-center">{error}</p>}
        </div>
        <DialogFooter>
          <Button type="button" onClick={handleImport} disabled={!file || uploading}>
            {uploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Đang nhập...
              </>
            ) : (
              "Nhập"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
