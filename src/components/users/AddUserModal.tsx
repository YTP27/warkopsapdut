import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { NewUser } from './types';
import { USER_ROLES } from './constants';

interface AddUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (user: NewUser) => void;
}

export default function AddUserModal({ isOpen, onClose, onSave }: AddUserModalProps) {
  const [newUser, setNewUser] = useState<NewUser>({
    name: '',
    email: '',
    role: USER_ROLES.CASHIER,
    password: ''
  });

  const handleSave = () => {
    onSave(newUser);
    setNewUser({ name: '', email: '', role: USER_ROLES.CASHIER, password: '' });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-poppins">Tambah Pengguna Baru</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="userName" className="font-poppins">Nama Lengkap</Label>
            <Input
              id="userName"
              value={newUser.name}
              onChange={(e) => setNewUser({...newUser, name: e.target.value})}
              className="font-poppins"
            />
          </div>
          <div>
            <Label htmlFor="userEmail" className="font-poppins">Email</Label>
            <Input
              id="userEmail"
              type="email"
              value={newUser.email}
              onChange={(e) => setNewUser({...newUser, email: e.target.value})}
              className="font-poppins"
            />
          </div>
          <div>
            <Label htmlFor="userRole" className="font-poppins">Role</Label>
            <Select 
              value={newUser.role} 
              onValueChange={(value: any) => setNewUser({...newUser, role: value})}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={USER_ROLES.CASHIER} className="font-poppins">Kasir</SelectItem>
                <SelectItem value={USER_ROLES.MANAGER} className="font-poppins">Manager</SelectItem>
                <SelectItem value={USER_ROLES.ADMIN} className="font-poppins">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="userPassword" className="font-poppins">Password</Label>
            <Input
              id="userPassword"
              type="password"
              value={newUser.password}
              onChange={(e) => setNewUser({...newUser, password: e.target.value})}
              className="font-poppins"
            />
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={onClose} className="flex-1 font-poppins">
              Batal
            </Button>
            <Button onClick={handleSave} className="flex-1 font-poppins">
              Simpan
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}