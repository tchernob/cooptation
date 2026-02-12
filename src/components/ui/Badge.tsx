import { motion } from 'framer-motion'
import { clsx } from 'clsx'

interface BadgeProps {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  icon?: React.ReactNode
  pulse?: boolean
  className?: string
  children: React.ReactNode
}

const variants = {
  default: 'bg-slate-100 text-slate-700',
  primary: 'bg-primary-100 text-primary-700',
  success: 'bg-success-100 text-success-700',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-red-100 text-red-700',
  info: 'bg-blue-100 text-blue-700',
  accent: 'bg-energy-100 text-energy-700',
}

const sizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-sm',
}

export function Badge({
  variant = 'default',
  size = 'md',
  icon,
  pulse = false,
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 font-medium rounded-full',
        variants[variant],
        sizes[size],
        pulse && 'animate-pulse',
        className
      )}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </span>
  )
}

interface PointsBadgeProps {
  points: number
  size?: 'sm' | 'md' | 'lg'
  showPlus?: boolean
  animated?: boolean
  className?: string
}

export function PointsBadge({
  points,
  size = 'md',
  showPlus = false,
  animated = true,
  className,
}: PointsBadgeProps) {
  const displayPoints = showPlus && points > 0 ? `+${points}` : points

  return (
    <motion.div
      initial={animated ? { scale: 0.8, opacity: 0 } : undefined}
      animate={{ scale: 1, opacity: 1 }}
      className={clsx(
        'inline-flex items-center gap-1 font-bold rounded-full',
        'bg-gradient-to-r from-accent-400 to-accent-500 text-white shadow-sm',
        size === 'sm' && 'px-2 py-0.5 text-xs',
        size === 'md' && 'px-3 py-1 text-sm',
        size === 'lg' && 'px-4 py-1.5 text-base',
        className
      )}
    >
      <span className="font-mono">{displayPoints}</span>
      <span className="text-amber-100">pts</span>
    </motion.div>
  )
}

interface LevelBadgeProps {
  level: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function LevelBadge({ level, size = 'md', className }: LevelBadgeProps) {
  const levelNames = ['Débutant', 'Apprenti', 'Confirmé', 'Expert', 'Maître', 'Légende']
  const levelName = levelNames[Math.min(level - 1, levelNames.length - 1)] || 'Novice'

  return (
    <div
      className={clsx(
        'inline-flex items-center gap-2 font-semibold rounded-full',
        'bg-gradient-to-r from-primary-500 to-energy-500 text-white',
        size === 'sm' && 'px-2.5 py-1 text-xs',
        size === 'md' && 'px-3 py-1.5 text-sm',
        size === 'lg' && 'px-4 py-2 text-base',
        className
      )}
    >
      <span className="font-mono">Niv. {level}</span>
      <span className="opacity-80">·</span>
      <span>{levelName}</span>
    </div>
  )
}

export default Badge
