export const USER_ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager', 
  CASHIER: 'cashier'
} as const;

export const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive'
} as const;

export const ROLE_LABELS = {
  [USER_ROLES.ADMIN]: 'Admin',
  [USER_ROLES.MANAGER]: 'Manager',
  [USER_ROLES.CASHIER]: 'Kasir'
};

export const ROLE_COLORS = {
  [USER_ROLES.ADMIN]: 'bg-purple-100 text-purple-800',
  [USER_ROLES.MANAGER]: 'bg-blue-100 text-blue-800',
  [USER_ROLES.CASHIER]: 'bg-green-100 text-green-800'
};

export const STATUS_COLORS = {
  [USER_STATUS.ACTIVE]: 'bg-green-100 text-green-800',
  [USER_STATUS.INACTIVE]: 'bg-red-100 text-red-800'
};