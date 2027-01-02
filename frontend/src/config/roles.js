export const PAGES = [
  { path: '/dashboard',     label: 'Dashboard',      roles: ['admin', 'standard', 'guest'] },
  { path: '/guest-info',    label: 'Guest Users',    roles: ['admin', 'standard'] },
  { path: '/standard-info', label: 'Standard Users', roles: ['admin'] },
]

// export const rolesFor = (path) => PAGES.find((p) => p.path === path).rolesfvg
export const rolesFor = (path) => PAGES.find((p) => p.path === path).roles