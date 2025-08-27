import { User } from './types';

export const sampleUsers: User[] = [
  {
    id: '1',
    name: 'Admin Utama',
    email: 'admin@teraskopi.com',
    role: 'admin',
    status: 'active',
    lastLogin: '2025-01-27 10:30'
  },
  {
    id: '2',
    name: 'Manager Operasional',
    email: 'manager@teraskopi.com',
    role: 'manager',
    status: 'active',
    lastLogin: '2025-01-27 09:15'
  },
  {
    id: '3',
    name: 'Kasir 1',
    email: 'kasir1@teraskopi.com',
    role: 'cashier',
    status: 'active',
    lastLogin: '2025-01-27 08:00'
  },
  {
    id: '4',
    name: 'Kasir 2',
    email: 'kasir2@teraskopi.com',
    role: 'cashier',
    status: 'inactive',
    lastLogin: '2025-01-25 16:45'
  }
];