import { Card } from '../ui/card';
import { User, UserCheck, Crown } from 'lucide-react';
import { User as UserType } from './types';

interface UserStatsCardsProps {
  users: UserType[];
}

export default function UserStatsCards({ users }: UserStatsCardsProps) {
  const activeUsers = users.filter(u => u.status === 'active').length;
  const adminUsers = users.filter(u => u.role === 'admin').length;
  const cashierUsers = users.filter(u => u.role === 'cashier').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 font-poppins">Total Pengguna</p>
            <p className="text-2xl font-bold text-gray-900 font-poppins">
              {users.length}
            </p>
          </div>
          <User className="h-8 w-8 text-gray-400" />
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 font-poppins">Pengguna Aktif</p>
            <p className="text-2xl font-bold text-green-600 font-poppins">
              {activeUsers}
            </p>
          </div>
          <UserCheck className="h-8 w-8 text-green-400" />
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 font-poppins">Admin</p>
            <p className="text-2xl font-bold text-purple-600 font-poppins">
              {adminUsers}
            </p>
          </div>
          <Crown className="h-8 w-8 text-purple-400" />
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 font-poppins">Kasir</p>
            <p className="text-2xl font-bold text-blue-600 font-poppins">
              {cashierUsers}
            </p>
          </div>
          <User className="h-8 w-8 text-blue-400" />
        </div>
      </Card>
    </div>
  );
}