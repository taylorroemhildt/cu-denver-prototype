import { Link, useLocation } from 'react-router-dom'
import {
  Home,
  CreditCard,
  ArrowLeftRight,
  Camera,
  PlusCircle,
  List,
  Settings,
  LogOut,
  Sun,
  Moon,
} from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Home', icon: Home, to: '/dashboard' },
  { label: 'Accounts', icon: CreditCard, to: '/accounts/acc1' },
  { label: 'Transfer', icon: ArrowLeftRight, to: '/transfer' },
  { label: 'Deposit', icon: Camera, to: '/deposit' },
  { label: 'Open Account', icon: PlusCircle, to: '/open-account' },
  { label: 'Transactions', icon: List, to: '/transactions' },
]

function NavItem({ to, icon: Icon, label, active }) {
  return (
    <Link
      to={to}
      className={cn(
        'flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors',
        active
          ? 'bg-gray-100 text-gray-900 font-semibold dark:bg-gray-800 dark:text-gray-100'
          : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100'
      )}
    >
      <Icon className="h-4 w-4 flex-shrink-0" />
      <span className="hidden lg:block">{label}</span>
    </Link>
  )
}

export default function Sidebar() {
  const location = useLocation()
  const { dark, toggle } = useTheme()

  return (
    <aside className="hidden md:flex w-16 lg:w-64 flex-col border-r border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 h-full">
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-5 border-b border-gray-200 dark:border-gray-800">
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-gray-900 dark:bg-gray-100">
          <span className="text-xs font-bold text-white dark:text-gray-900">CU</span>
        </div>
        <div className="hidden lg:block">
          <p className="text-sm font-bold text-gray-900 dark:text-gray-100 leading-tight">CU Denver</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Member Portal</p>
        </div>
      </div>

      {/* Main nav */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navItems.map((item) => (
          <NavItem
            key={item.to}
            to={item.to}
            icon={item.icon}
            label={item.label}
            active={
              item.to === '/dashboard'
                ? location.pathname === '/dashboard'
                : location.pathname.startsWith(item.to)
            }
          />
        ))}
      </nav>

      {/* Bottom items */}
      <div className="px-2 py-4 border-t border-gray-200 dark:border-gray-800 space-y-1">
        {/* Dark mode toggle */}
        <button
          onClick={toggle}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
          aria-label="Toggle dark mode"
        >
          {dark ? <Sun className="h-4 w-4 flex-shrink-0" /> : <Moon className="h-4 w-4 flex-shrink-0" />}
          <span className="hidden lg:block">{dark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>

        <NavItem
          to="/settings"
          icon={Settings}
          label="Settings"
          active={location.pathname === '/settings'}
        />

        <Link
          to="/"
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100 transition-colors"
        >
          <LogOut className="h-4 w-4 flex-shrink-0" />
          <span className="hidden lg:block">Sign Out</span>
        </Link>
      </div>
    </aside>
  )
}
