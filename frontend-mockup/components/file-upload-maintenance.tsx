"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Paperclip, X, UploadCloud, Loader2 } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

interface FileUploadMaintenanceProps {
  onFileUpload: (files: { name: string; url: string; size: number; type: string }[]) => void
}

export default function FileUploadMaintenance({ onFileUpload }: FileUploadMaintenanceProps) {
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((prevFiles) => [...prevFiles, ...acceptedFiles])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop })

  const handleRemoveFile = (fileToRemove: File) => {
    setFiles((prevFiles) => prevFiles.filter((file) => file !== fileToRemove))
  }

  const handleUpload = async () => {
    if (files.length === 0) {
      toast({
        title: "Không có tệp để tải lên",
        description: "Vui lòng kéo và thả hoặc chọn tệp để tải lên.",
        variant: "destructive",
      })
      return
    }

    setUploading(true)
    setProgress(0)

    const uploadedFileDetails: { name: string; url: string; size: number; type: string }[] = []

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      // Simulate file upload progress
      for (let p = 0; p <= 100; p += 10) {
        await new Promise((resolve) => setTimeout(resolve, 100))
        setProgress(Math.min(100, (i * 100 + p) / files.length))
      }

      // Simulate a successful upload URL
      const fileUrl = `/uploads/${Date.now()}-${file.name}`
      uploadedFileDetails.push({
        name: file.name,
        url: fileUrl,
        size: file.size,
        type: file.type,
      })
    }

    onFileUpload(uploadedFileDetails)
    toast({
      title: "Tải lên thành công",
      description: `${files.length} tệp đã được tải lên.`,
    })

    setFiles([])
    setUploading(false)
    setProgress(0)
  }

  return (
    <div className="border border-dashed border-gray-300 rounded-lg p-6 text-center bg-gray-50">
      <div {...getRootProps()} className="cursor-pointer p-4 rounded-md hover:bg-gray-100 transition-colors">
        <input {...getInputProps()} />
        {isDragActive ? (
          <p className="text-gray-600">Thả tệp vào đây...</p>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2">
            <UploadCloud className="w-8 h-8 text-gray-500" />
            <p className="text-gray-600">
              Kéo và thả tệp vào đây, hoặc <span className="text-blue-600 font-medium">nhấn để chọn tệp</span>
            </p>
            <p className="text-sm text-gray-500">Hỗ trợ PDF, hình ảnh, tài liệu (tối đa 10MB)</p>
          </div>
        )}
      </div>

      {files.length > 0 && (
        <div className="mt-4 border-t border-gray-200 pt-4">
          <h3 className="text-md font-medium text-gray-700 mb-3 text-left">Tệp đã chọn:</h3>
          <ul className="space-y-2 text-left">
            {files.map((file, index) => (
              <li
                key={index}
                className="flex items-center justify-between bg-white p-2 rounded-md shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-2">
                  <Paperclip className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-800">{file.name}</span>
                  <span className="text-xs text-gray-500">({(file.size / 1024).toFixed(2)} KB)</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveFile(file)}
                  className="text-gray-400 hover:text-red-500"
                >
                  <X className="w-4 h-4" />
                </Button>
              </li>
            ))}
          </ul>
          {uploading && (
            <div className="mt-4">
              <Progress value={progress} className="w-full" />
              <p className="text-sm text-gray-600 mt-2">Đang tải lên... {progress.toFixed(0)}%</p>
            </div>
          )}
          <Button
            onClick={handleUpload}
            disabled={uploading}
            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            {uploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Đang tải lên...
              </>
            ) : (
              "Tải lên tệp"
            )}
          </Button>
        </div>
      )}
    </div>
  )
}
