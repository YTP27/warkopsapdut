import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { 
  Store, 
  User, 
  Bell, 
  Palette, 
  Database,
  Shield,
  Save,
  AlertCircle
} from 'lucide-react';

export default function Settings() {
  const [businessInfo, setBusinessInfo] = useState({
    name: 'Teras Kopi & Food',
    address: 'Jl. Merdeka No. 123, Jakarta',
    phone: '+62 812-3456-7890',
    email: 'info@teraskopi.com',
    description: 'Warung kopi dengan suasana nyaman dan menu berkualitas'
  });

  const [notifications, setNotifications] = useState({
    lowStock: true,
    newOrders: true,
    dailyReport: false,
    promotions: true
  });

  const [preferences, setPreferences] = useState({
    currency: 'IDR',
    timezone: 'Asia/Jakarta',
    language: 'id',
    theme: 'light'
  });

  const handleSaveBusinessInfo = () => {
    alert('Informasi bisnis berhasil disimpan!');
  };

  const handleSaveNotifications = () => {
    alert('Pengaturan notifikasi berhasil disimpan!');
  };

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6 bg-gray-50 min-h-screen font-poppins pt-16 md:pt-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 font-poppins">
          Pengaturan
        </h1>
        <p className="text-gray-600 font-poppins text-sm md:text-base">
          Kelola pengaturan sistem dan preferensi aplikasi
        </p>
      </div>

      <div className="space-y-4 md:space-y-6 lg:grid lg:grid-cols-3 lg:gap-6">
        {/* Business Information */}
        <div className="lg:col-span-2 space-y-4 md:space-y-6">
          <Card className="p-4 md:p-6">
            <div className="flex items-center mb-4">
              <Store className="h-5 w-5 text-gray-500 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900 font-poppins">
                Informasi Bisnis
              </h2>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="businessName" className="font-poppins">Nama Bisnis</Label>
                  <Input
                    id="businessName"
                    value={businessInfo.name}
                    onChange={(e) => setBusinessInfo({...businessInfo, name: e.target.value})}
                    className="font-poppins"
                  />
                </div>
                <div>
                  <Label htmlFor="businessPhone" className="font-poppins">Nomor Telepon</Label>
                  <Input
                    id="businessPhone"
                    value={businessInfo.phone}
                    onChange={(e) => setBusinessInfo({...businessInfo, phone: e.target.value})}
                    className="font-poppins"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="businessEmail" className="font-poppins">Email</Label>
                <Input
                  id="businessEmail"
                  type="email"
                  value={businessInfo.email}
                  onChange={(e) => setBusinessInfo({...businessInfo, email: e.target.value})}
                  className="font-poppins"
                />
              </div>

              <div>
                <Label htmlFor="businessAddress" className="font-poppins">Alamat</Label>
                <Textarea
                  id="businessAddress"
                  value={businessInfo.address}
                  onChange={(e) => setBusinessInfo({...businessInfo, address: e.target.value})}
                  rows={2}
                  className="font-poppins"
                />
              </div>

              <div>
                <Label htmlFor="businessDescription" className="font-poppins">Deskripsi</Label>
                <Textarea
                  id="businessDescription"
                  value={businessInfo.description}
                  onChange={(e) => setBusinessInfo({...businessInfo, description: e.target.value})}
                  rows={3}
                  className="font-poppins"
                />
              </div>

              <Button onClick={handleSaveBusinessInfo} className="font-poppins w-full md:w-auto">
                <Save className="h-4 w-4 mr-2" />
                Simpan Informasi Bisnis
              </Button>
            </div>
          </Card>

          {/* System Preferences */}
          <Card className="p-4 md:p-6">
            <div className="flex items-center mb-4">
              <Palette className="h-5 w-5 text-gray-500 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900 font-poppins">
                Preferensi Sistem
              </h2>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="currency" className="font-poppins">Mata Uang</Label>
                  <Input
                    id="currency"
                    value={preferences.currency}
                    onChange={(e) => setPreferences({...preferences, currency: e.target.value})}
                    className="font-poppins"
                  />
                </div>
                <div>
                  <Label htmlFor="timezone" className="font-poppins">Zona Waktu</Label>
                  <Input
                    id="timezone"
                    value={preferences.timezone}
                    onChange={(e) => setPreferences({...preferences, timezone: e.target.value})}
                    className="font-poppins"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="language" className="font-poppins">Bahasa</Label>
                  <Input
                    id="language"
                    value={preferences.language}
                    onChange={(e) => setPreferences({...preferences, language: e.target.value})}
                    className="font-poppins"
                  />
                </div>
                <div>
                  <Label htmlFor="theme" className="font-poppins">Tema</Label>
                  <Input
                    id="theme"
                    value={preferences.theme}
                    onChange={(e) => setPreferences({...preferences, theme: e.target.value})}
                    className="font-poppins"
                  />
                </div>
              </div>

              <Button className="font-poppins w-full md:w-auto">
                <Save className="h-4 w-4 mr-2" />
                Simpan Preferensi
              </Button>
            </div>
          </Card>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-4 md:space-y-6">
          {/* Notifications */}
          <Card className="p-4 md:p-6">
            <div className="flex items-center mb-4">
              <Bell className="h-5 w-5 text-gray-500 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900 font-poppins">
                Notifikasi
              </h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="lowStock" className="font-poppins text-sm">Stok Menipis</Label>
                <Switch
                  id="lowStock"
                  checked={notifications.lowStock}
                  onCheckedChange={(checked) => setNotifications({...notifications, lowStock: checked})}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="newOrders" className="font-poppins text-sm">Order Baru</Label>
                <Switch
                  id="newOrders"
                  checked={notifications.newOrders}
                  onCheckedChange={(checked) => setNotifications({...notifications, newOrders: checked})}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="dailyReport" className="font-poppins text-sm">Laporan Harian</Label>
                <Switch
                  id="dailyReport"
                  checked={notifications.dailyReport}
                  onCheckedChange={(checked) => setNotifications({...notifications, dailyReport: checked})}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="promotions" className="font-poppins text-sm">Promosi</Label>
                <Switch
                  id="promotions"
                  checked={notifications.promotions}
                  onCheckedChange={(checked) => setNotifications({...notifications, promotions: checked})}
                />
              </div>

              <Separator />

              <Button onClick={handleSaveNotifications} size="sm" className="w-full font-poppins">
                <Save className="h-4 w-4 mr-2" />
                Simpan Notifikasi
              </Button>
            </div>
          </Card>

          {/* Security */}
          <Card className="p-4 md:p-6">
            <div className="flex items-center mb-4">
              <Shield className="h-5 w-5 text-gray-500 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900 font-poppins">
                Keamanan
              </h2>
            </div>
            
            <div className="space-y-3">
              <Button variant="outline" size="sm" className="w-full font-poppins">
                Ubah Password
              </Button>
              <Button variant="outline" size="sm" className="w-full font-poppins">
                Backup Data
              </Button>
              <Button variant="outline" size="sm" className="w-full font-poppins">
                Export Data
              </Button>
            </div>
          </Card>

          {/* System Info */}
          <Card className="p-4 md:p-6">
            <div className="flex items-center mb-4">
              <Database className="h-5 w-5 text-gray-500 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900 font-poppins">
                Info Sistem
              </h2>
            </div>
            
            <div className="space-y-2 text-sm text-gray-600 font-poppins">
              <div className="flex justify-between">
                <span>Versi Aplikasi:</span>
                <span>v1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span>Database:</span>
                <span>Supabase</span>
              </div>
              <div className="flex justify-between">
                <span>Status:</span>
                <span className="text-green-600">Online</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}