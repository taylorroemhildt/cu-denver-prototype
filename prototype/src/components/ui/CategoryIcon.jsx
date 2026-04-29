import {
  ShoppingCart, Fuel, Utensils, Smartphone, ShoppingBag,
  Zap, Dumbbell, ArrowLeftRight, TrendingUp, Banknote, Circle,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const iconMap = {
  'Groceries':      ShoppingCart,
  'Gas':            Fuel,
  'Dining':         Utensils,
  'Subscriptions':  Smartphone,
  'Shopping':       ShoppingBag,
  'Utilities':      Zap,
  'Health & Fitness': Dumbbell,
  'Transfer':       ArrowLeftRight,
  'Income':         TrendingUp,
  'Interest':       TrendingUp,
  'Cash':           Banknote,
}

export default function CategoryIcon({ category, className }) {
  const Icon = iconMap[category] || Circle
  return <Icon className={cn('h-4 w-4', className)} aria-hidden="true" />
}
