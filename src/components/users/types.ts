export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'cashier';
  status: 'active' | 'inactive';
  avatar?: string;
  lastLogin?: string;
}

export interface NewUser {
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'cashier';
  password: string;
}