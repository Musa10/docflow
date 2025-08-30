// src/constants/routes.ts

export const routes = [
  {
    path: '/dashboard',
    name: 'Dashboard',
    icon: 'dashboard',
    roles: ['admin', 'user'],
  },
  {
    path: '/users',
    name: 'Users',
    icon: 'users',
    roles: ['admin'],
  },
  {
    path: '/settings',
    name: 'Settings',
    icon: 'settings',
    roles: ['user'],
  },
]
