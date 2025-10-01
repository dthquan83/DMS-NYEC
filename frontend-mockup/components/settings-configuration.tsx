"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Settings, Bell, Shield, Database, Mail, Smartphone, Save, RefreshCw } from "lucide-react"

export default function SettingsConfiguration() {
  const [settings, setSettings] = useState({
    // General Settings
    companyName: "DSM-NTEC",
    systemName: "Maintenance Management System",
    timezone: "Asia/Ho_Chi_Minh",
    language: "vi",
    dateFormat: "dd/MM/yyyy",
    currency: "VND",

    // Notification Settings
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    maintenanceReminders: true,
    alertThreshold: 24, // hours

    // Security Settings
    sessionTimeout: 30, // minutes
    passwordExpiry: 90, // days
    twoFactorAuth: false,
    loginAttempts: 5,

    // System Settings
    autoBackup: true,
    backupFrequency: "daily",
    dataRetention: 365, // days
    maintenanceWindow: "02:00-04:00",
  })

  const handleSettingChange = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const handleSave = () => {
    // Save settings logic here
    console.log("Saving settings:", settings)
  }

  const handleReset = () => {
    // Reset to default settings
    console.log("Resetting settings to default")
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent">
            Cài đặt hệ thống
          </h1>
          <p className="text-emerald-600">Cấu hình và tùy chỉnh hệ thống theo nhu cầu</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleReset}
            className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 bg-transparent"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Khôi phục mặc định
          </Button>
          <Button
            onClick={handleSave}
            className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white"
          >
            <Save className="w-4 h-4 mr-2" />
            Lưu cài đặt
          </Button>
        </div>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-emerald-50">
          <TabsTrigger value="general" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
            <Settings className="w-4 h-4 mr-2" />
            Chung
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
            <Bell className="w-4 h-4 mr-2" />
            Thông báo
          </TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
            <Shield className="w-4 h-4 mr-2" />
            Bảo mật
          </TabsTrigger>
          <TabsTrigger value="system" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
            <Database className="w-4 h-4 mr-2" />
            Hệ thống
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
              <CardTitle className="text-emerald-700">Cài đặt chung</CardTitle>
              <CardDescription className="text-emerald-600">Cấu hình thông tin cơ bản của hệ thống</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="companyName" className="text-emerald-700">
                    Tên công ty
                  </Label>
                  <Input
                    id="companyName"
                    value={settings.companyName}
                    onChange={(e) => handleSettingChange("companyName", e.target.value)}
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="systemName" className="text-emerald-700">
                    Tên hệ thống
                  </Label>
                  <Input
                    id="systemName"
                    value={settings.systemName}
                    onChange={(e) => handleSettingChange("systemName", e.target.value)}
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone" className="text-emerald-700">
                    Múi giờ
                  </Label>
                  <Select value={settings.timezone} onValueChange={(value) => handleSettingChange("timezone", value)}>
                    <SelectTrigger className="border-emerald-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Asia/Ho_Chi_Minh">Việt Nam (UTC+7)</SelectItem>
                      <SelectItem value="Asia/Bangkok">Bangkok (UTC+7)</SelectItem>
                      <SelectItem value="Asia/Singapore">Singapore (UTC+8)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="language" className="text-emerald-700">
                    Ngôn ngữ
                  </Label>
                  <Select value={settings.language} onValueChange={(value) => handleSettingChange("language", value)}>
                    <SelectTrigger className="border-emerald-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vi">Tiếng Việt</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateFormat" className="text-emerald-700">
                    Định dạng ngày
                  </Label>
                  <Select
                    value={settings.dateFormat}
                    onValueChange={(value) => handleSettingChange("dateFormat", value)}
                  >
                    <SelectTrigger className="border-emerald-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dd/MM/yyyy">DD/MM/YYYY</SelectItem>
                      <SelectItem value="MM/dd/yyyy">MM/DD/YYYY</SelectItem>
                      <SelectItem value="yyyy-MM-dd">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency" className="text-emerald-700">
                    Đơn vị tiền tệ
                  </Label>
                  <Select value={settings.currency} onValueChange={(value) => handleSettingChange("currency", value)}>
                    <SelectTrigger className="border-emerald-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="VND">VND (₫)</SelectItem>
                      <SelectItem value="USD">USD ($)</SelectItem>
                      <SelectItem value="EUR">EUR (€)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
              <CardTitle className="text-emerald-700">Cài đặt thông báo</CardTitle>
              <CardDescription className="text-emerald-600">Cấu hình các loại thông báo và cảnh báo</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-emerald-700 flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Thông báo qua Email
                    </Label>
                    <p className="text-sm text-emerald-600">Nhận thông báo qua email</p>
                  </div>
                  <Switch
                    checked={settings.emailNotifications}
                    onCheckedChange={(checked) => handleSettingChange("emailNotifications", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-emerald-700 flex items-center gap-2">
                      <Smartphone className="w-4 h-4" />
                      Thông báo qua SMS
                    </Label>
                    <p className="text-sm text-emerald-600">Nhận thông báo qua tin nhắn</p>
                  </div>
                  <Switch
                    checked={settings.smsNotifications}
                    onCheckedChange={(checked) => handleSettingChange("smsNotifications", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-emerald-700 flex items-center gap-2">
                      <Bell className="w-4 h-4" />
                      Thông báo đẩy
                    </Label>
                    <p className="text-sm text-emerald-600">Nhận thông báo đẩy trên trình duyệt</p>
                  </div>
                  <Switch
                    checked={settings.pushNotifications}
                    onCheckedChange={(checked) => handleSettingChange("pushNotifications", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-emerald-700">Nhắc nhở bảo trì</Label>
                    <p className="text-sm text-emerald-600">Tự động nhắc nhở khi đến hạn bảo trì</p>
                  </div>
                  <Switch
                    checked={settings.maintenanceReminders}
                    onCheckedChange={(checked) => handleSettingChange("maintenanceReminders", checked)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="alertThreshold" className="text-emerald-700">
                  Ngưỡng cảnh báo (giờ)
                </Label>
                <Input
                  id="alertThreshold"
                  type="number"
                  value={settings.alertThreshold}
                  onChange={(e) => handleSettingChange("alertThreshold", Number.parseInt(e.target.value))}
                  className="border-sky-200 focus:border-sky-400 focus:ring-sky-400"
                />
                <p className="text-sm text-emerald-600">Thời gian trước khi gửi cảnh báo bảo trì</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
              <CardTitle className="text-emerald-700">Cài đặt bảo mật</CardTitle>
              <CardDescription className="text-emerald-600">Cấu hình các tùy chọn bảo mật hệ thống</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout" className="text-emerald-700">
                    Thời gian hết phiên (phút)
                  </Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    value={settings.sessionTimeout}
                    onChange={(e) => handleSettingChange("sessionTimeout", Number.parseInt(e.target.value))}
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="passwordExpiry" className="text-emerald-700">
                    Hết hạn mật khẩu (ngày)
                  </Label>
                  <Input
                    id="passwordExpiry"
                    type="number"
                    value={settings.passwordExpiry}
                    onChange={(e) => handleSettingChange("passwordExpiry", Number.parseInt(e.target.value))}
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="loginAttempts" className="text-emerald-700">
                    Số lần đăng nhập tối đa
                  </Label>
                  <Input
                    id="loginAttempts"
                    type="number"
                    value={settings.loginAttempts}
                    onChange={(e) => handleSettingChange("loginAttempts", Number.parseInt(e.target.value))}
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-emerald-700">Xác thực hai yếu tố</Label>
                  <p className="text-sm text-emerald-600">Bật xác thực hai yếu tố cho tài khoản</p>
                </div>
                <Switch
                  checked={settings.twoFactorAuth}
                  onCheckedChange={(checked) => handleSettingChange("twoFactorAuth", checked)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-6">
          <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-lg">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
              <CardTitle className="text-emerald-700">Cài đặt hệ thống</CardTitle>
              <CardDescription className="text-emerald-600">Cấu hình các tùy chọn hệ thống và sao lưu</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-emerald-700">Tự động sao lưu</Label>
                  <p className="text-sm text-emerald-600">Tự động sao lưu dữ liệu định kỳ</p>
                </div>
                <Switch
                  checked={settings.autoBackup}
                  onCheckedChange={(checked) => handleSettingChange("autoBackup", checked)}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="backupFrequency" className="text-emerald-700">
                    Tần suất sao lưu
                  </Label>
                  <Select
                    value={settings.backupFrequency}
                    onValueChange={(value) => handleSettingChange("backupFrequency", value)}
                  >
                    <SelectTrigger className="border-emerald-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Hàng giờ</SelectItem>
                      <SelectItem value="daily">Hàng ngày</SelectItem>
                      <SelectItem value="weekly">Hàng tuần</SelectItem>
                      <SelectItem value="monthly">Hàng tháng</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dataRetention" className="text-emerald-700">
                    Lưu trữ dữ liệu (ngày)
                  </Label>
                  <Input
                    id="dataRetention"
                    type="number"
                    value={settings.dataRetention}
                    onChange={(e) => handleSettingChange("dataRetention", Number.parseInt(e.target.value))}
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maintenanceWindow" className="text-emerald-700">
                    Cửa sổ bảo trì hệ thống
                  </Label>
                  <Input
                    id="maintenanceWindow"
                    value={settings.maintenanceWindow}
                    onChange={(e) => handleSettingChange("maintenanceWindow", e.target.value)}
                    placeholder="HH:MM-HH:MM"
                    className="border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
