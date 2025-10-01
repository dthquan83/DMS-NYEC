export interface Equipment {
  id: string
  serialNumber: string
  type: "ATM" | "CDM" | "CRM" | "Kiosk" | "Other"
  model: string
  manufacturer: string
  location: string
  address: string
  status: "operational" | "maintenance" | "error" | "offline"
  customer: string
  installationDate: string
  warrantyExpiry: string
  lastMaintenance: string
  nextMaintenance: string
  specifications: {
    voltage: string
    power: string
    dimensions: string
    weight: string
    operatingTemp: string
  }
  maintenanceHistory: MaintenanceRecord[]
  documents: Document[]
  createdAt: string
  updatedAt: string
}

export interface MaintenanceRecord {
  id: string
  equipmentId: string
  type: "PM" | "CM" | "EM" // Preventive, Corrective, Emergency
  date: string
  technician: string
  duration: number // minutes
  status: "scheduled" | "in-progress" | "completed" | "cancelled"
  description: string
  partsUsed: Part[]
  issues: Issue[]
  photos: string[]
  cost: number
  notes: string
}

export interface Part {
  partId: string
  partName: string
  quantity: number
  unitPrice: number
}

export interface Issue {
  id: string
  description: string
  severity: "low" | "medium" | "high" | "critical"
  resolved: boolean
}

export interface PartUsed {
  partId: string
  partName: string
  quantity: number
  unitPrice: number
}

export interface Document {
  id: string
  name: string
  type: "manual" | "certificate" | "warranty" | "report" | "other"
  url: string
  uploadDate: string
  size: number
}

export interface User {
  id: string
  username: string
  name: string
  email: string
  phone: string
  role: "admin" | "technician"
  department: string
  avatar?: string
  permissions: string[]
  isActive: boolean
  createdAt: string
}

export interface InventoryItem {
  id: string
  partNumber: string
  name: string
  description: string
  category: string
  quantity: number
  minQuantity: number
  maxQuantity: number
  unitPrice: number
  supplier: string
  location: string
  lastRestocked: string
  expiryDate?: string
  status: "in-stock" | "low-stock" | "out-of-stock" | "expired"
}

export interface Schedule {
  id: string
  equipmentId: string
  equipmentName: string
  type: "maintenance" | "inspection" | "repair"
  scheduledDate: string
  estimatedDuration: number
  assignedTechnician: string
  priority: "low" | "medium" | "high" | "urgent"
  status: "scheduled" | "in-progress" | "completed" | "cancelled" | "rescheduled"
  description: string
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface Notification {
  id: string
  type: "maintenance" | "alert" | "system" | "reminder"
  title: string
  message: string
  priority: "low" | "medium" | "high" | "critical"
  isRead: boolean
  createdAt: string
  equipmentId?: string
  userId?: string
}
