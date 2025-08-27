import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../ui/table';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '../ui/dropdown-menu';
import { 
  Search, 
  Plus, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  UserCheck,
  Filter
} from 'lucide-react';

import UserStatsCards from './UserStatsCards';
import AddUserModal from './AddUserModal';
import { User, NewUser } from './types';
import { sampleUsers } from './sampleData';
import { 
  getRoleIcon, 
  getRoleColor, 
  getStatusColor, 
  getRoleLabel, 
  getInitials, 
  formatLastLogin 
} from './helpers';
import { USER_ROLES } from './constants';

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>(sampleUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredUsers = (users || []).filter(user => {
    // Add null checks for all string operations
    const name = user?.name || '';
    const email = user?.email || '';
    const role = user?.role || '';
    
    const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const handleAddUser = (userData: NewUser) => {
    const user: User = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      role: userData.role,
      status: 'active',
      lastLogin: undefined
    };
    
    setUsers([...users, user]);
    setIsAddUserOpen(false);
    alert('Pengguna berhasil ditambahkan!');
  };

  const handleDeleteUser = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus pengguna ini?')) {
      setUsers(users.filter(user => user.id !== id));
      alert('Pengguna berhasil dihapus!');
    }
  };

  const toggleUserStatus = (id: string) => {
    setUsers(users.map(user => 
      user.id === id 
        ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
        : user
    ));
  };

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6 bg-gray-50 min-h-screen font-poppins pt-16 md:pt-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 font-poppins">
              Manajemen Pengguna
            </h1>
            <p className="text-gray-600 font-poppins text-sm md:text-base">
              Kelola akses pengguna dan hak akses sistem
            </p>
          </div>
          <Button onClick={() => setIsAddUserOpen(true)} className="font-poppins w-full sm:w-auto">
            <Plus className="h-4 w-4 mr-2" />
            Tambah Pengguna
          </Button>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="md:hidden">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="w-full font-poppins"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filter & Cari
          </Button>
        </div>
      </div>

      {/* Stats */}
      <UserStatsCards users={users} />

      {/* Filters */}
      <Card className={`p-4 ${showFilters || 'hidden md:block'}`}>
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Cari pengguna..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 font-poppins"
            />
          </div>
          
          {/* Role Filter */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700 font-poppins">Role:</p>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedRole === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedRole('all')}
                className="font-poppins"
              >
                Semua
              </Button>
              <Button
                variant={selectedRole === USER_ROLES.ADMIN ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedRole(USER_ROLES.ADMIN)}
                className="font-poppins"
              >
                Admin
              </Button>
              <Button
                variant={selectedRole === USER_ROLES.MANAGER ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedRole(USER_ROLES.MANAGER)}
                className="font-poppins"
              >
                Manager
              </Button>
              <Button
                variant={selectedRole === USER_ROLES.CASHIER ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedRole(USER_ROLES.CASHIER)}
                className="font-poppins"
              >
                Kasir
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Desktop Table */}
      <Card className="hidden md:block">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-poppins">Pengguna</TableHead>
                <TableHead className="font-poppins">Email</TableHead>
                <TableHead className="font-poppins">Role</TableHead>
                <TableHead className="font-poppins">Status</TableHead>
                <TableHead className="font-poppins">Login Terakhir</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 font-poppins text-gray-500">
                    {searchTerm || selectedRole !== 'all' 
                      ? 'Pengguna tidak ditemukan' 
                      : 'Belum ada pengguna terdaftar'}
                  </TableCell>
                </TableRow>
              ) : (
                filteredUsers.map(user => {
                  const RoleIcon = getRoleIcon(user?.role || '');
                  return (
                    <TableRow key={user?.id || Math.random()}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={user?.avatar} />
                            <AvatarFallback className="font-poppins">
                              {getInitials(user?.name || 'User')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-gray-900 font-poppins">
                              {user?.name || 'Unnamed User'}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-poppins">
                        {user?.email || '-'}
                      </TableCell>
                      <TableCell>
                        <Badge className={`${getRoleColor(user?.role || '')} font-poppins`}>
                          <RoleIcon className="h-4 w-4 mr-1" />
                          {getRoleLabel(user?.role || '')}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={`${getStatusColor(user?.status || '')} font-poppins`}>
                          {user?.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-poppins">
                        {formatLastLogin(user?.lastLogin)}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem className="font-poppins">
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => toggleUserStatus(user?.id)}
                              className="font-poppins"
                            >
                              <UserCheck className="h-4 w-4 mr-2" />
                              {user?.status === 'active' ? 'Nonaktifkan' : 'Aktifkan'}
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => handleDeleteUser(user?.id)}
                              className="text-red-600 font-poppins"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Hapus
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Mobile Card Layout */}
      <div className="md:hidden space-y-3">
        {filteredUsers.length === 0 ? (
          <Card className="p-4">
            <div className="text-center py-8 font-poppins text-gray-500">
              {searchTerm || selectedRole !== 'all' 
                ? 'Pengguna tidak ditemukan' 
                : 'Belum ada pengguna terdaftar'}
            </div>
          </Card>
        ) : (
          filteredUsers.map(user => {
            const RoleIcon = getRoleIcon(user?.role || '');
            return (
              <Card key={user?.id || Math.random()} className="p-4">
                <div className="flex items-start space-x-3">
                  <Avatar className="h-12 w-12 flex-shrink-0">
                    <AvatarImage src={user?.avatar} />
                    <AvatarFallback className="font-poppins">
                      {getInitials(user?.name || 'User')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 font-poppins truncate">
                          {user?.name || 'Unnamed User'}
                        </h3>
                        <p className="text-sm text-gray-500 font-poppins truncate">
                          {user?.email || '-'}
                        </p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 flex-shrink-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="font-poppins">
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => toggleUserStatus(user?.id)}
                            className="font-poppins"
                          >
                            <UserCheck className="h-4 w-4 mr-2" />
                            {user?.status === 'active' ? 'Nonaktifkan' : 'Aktifkan'}
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleDeleteUser(user?.id)}
                            className="text-red-600 font-poppins"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Hapus
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={`${getRoleColor(user?.role || '')} font-poppins text-xs`}>
                        <RoleIcon className="h-3 w-3 mr-1" />
                        {getRoleLabel(user?.role || '')}
                      </Badge>
                      <Badge className={`${getStatusColor(user?.status || '')} font-poppins text-xs`}>
                        {user?.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                      </Badge>
                    </div>
                    
                    <p className="text-xs text-gray-500 font-poppins">
                      Login terakhir: {formatLastLogin(user?.lastLogin)}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>

      {/* Add User Modal */}
      <AddUserModal
        isOpen={isAddUserOpen}
        onClose={() => setIsAddUserOpen(false)}
        onSave={handleAddUser}
      />
    </div>
  );
}