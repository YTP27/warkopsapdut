import { Crown, Shield, User } from 'lucide-react';
import { ROLE_COLORS, STATUS_COLORS, ROLE_LABELS } from './constants';

export const getRoleIcon = (role: string) => {
  switch (role) {
    case 'admin':
      return Crown;
    case 'manager':
      return Shield;
    case 'cashier':
      return User;
    default:
      return User;
  }
};

export const getRoleColor = (role: string) => {
  return ROLE_COLORS[role as keyof typeof ROLE_COLORS] || 'bg-gray-100 text-gray-800';
};

export const getStatusColor = (status: string) => {
  return STATUS_COLORS[status as keyof typeof STATUS_COLORS] || 'bg-gray-100 text-gray-800';
};

export const getRoleLabel = (role: string) => {
  return ROLE_LABELS[role as keyof typeof ROLE_LABELS] || role;
};

export const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
};

export const formatLastLogin = (lastLogin?: string) => {
  return lastLogin ? new Date(lastLogin).toLocaleString('id-ID') : '-';
};