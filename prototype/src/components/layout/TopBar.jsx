import { Bell, Sun, Moon } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'
import { Button } from '@/components/ui/button'

export default function TopBar({ title }) {
  const { dark, toggle } = useTheme()

  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-800 dark:bg-gray-900">
      <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h1>

      <div className="flex items-center gap-2">
        {/* Dark mode toggle — visible on mobile, hidden on desktop (sidebar handles it) */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggle}
          aria-label="Toggle dark mode"
          className="md:hidden"
        >
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>

        {/* Notifications */}
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell className="h-4 w-4" />
        </Button>

        {/* Avatar */}
        <button
          className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-900 text-xs font-semibold text-white dark:bg-gray-100 dark:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
          aria-label="Account menu"
        >
          SM
        </button>
      </div>
    </header>
  )
}
