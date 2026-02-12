import { motion } from 'framer-motion'
import { clsx } from 'clsx'

interface ProgressProps {
  value: number
  max?: number
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'success' | 'accent' | 'gradient'
  showLabel?: boolean
  label?: string
  animated?: boolean
  className?: string
}

const sizes = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-4',
}

const variants = {
  primary: 'bg-primary-500',
  success: 'bg-success-500',
  accent: 'bg-accent-500',
  gradient: 'bg-gradient-to-r from-primary-500 via-energy-500 to-accent-500',
}

export function Progress({
  value,
  max = 100,
  size = 'md',
  variant = 'primary',
  showLabel = false,
  label,
  animated = true,
  className,
}: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

  return (
    <div className={clsx('w-full', className)}>
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-2">
          {label && (
            <span className="text-sm font-medium text-slate-700">{label}</span>
          )}
          {showLabel && (
            <span className="text-sm font-semibold text-slate-900 font-mono">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div
        className={clsx(
          'w-full bg-slate-100 rounded-full overflow-hidden',
          sizes[size]
        )}
      >
        <motion.div
          className={clsx('h-full rounded-full', variants[variant])}
          initial={animated ? { width: 0 } : undefined}
          animate={{ width: `${percentage}%` }}
          transition={{
            type: 'spring',
            stiffness: 50,
            damping: 15,
            duration: 0.8,
          }}
        />
      </div>
    </div>
  )
}

interface StepProgressProps {
  currentStep: number
  totalSteps: number
  labels?: string[]
  className?: string
}

export function StepProgress({
  currentStep,
  totalSteps,
  labels,
  className,
}: StepProgressProps) {
  return (
    <div className={clsx('w-full', className)}>
      <div className="flex items-center justify-between">
        {Array.from({ length: totalSteps }).map((_, index) => {
          const isCompleted = index < currentStep
          const isCurrent = index === currentStep
          const isLast = index === totalSteps - 1

          return (
            <div key={index} className="flex items-center flex-1 last:flex-none">
              {/* Step circle */}
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{
                  scale: isCurrent ? 1.1 : 1,
                  backgroundColor: isCompleted || isCurrent ? '#6366F1' : '#E2E8F0',
                }}
                className={clsx(
                  'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors',
                  (isCompleted || isCurrent) ? 'text-white' : 'text-slate-400'
                )}
              >
                {isCompleted ? (
                  <motion.svg
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <motion.path
                      d="M5 13l4 4L19 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                ) : (
                  index + 1
                )}
              </motion.div>

              {/* Connector line */}
              {!isLast && (
                <div className="flex-1 h-1 mx-3 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: isCompleted ? '100%' : '0%' }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Labels */}
      {labels && (
        <div className="flex justify-between mt-3">
          {labels.map((label, index) => (
            <span
              key={index}
              className={clsx(
                'text-xs font-medium transition-colors',
                index <= currentStep ? 'text-primary-600' : 'text-slate-400'
              )}
              style={{ width: index === labels.length - 1 ? 'auto' : `${100 / totalSteps}%` }}
            >
              {label}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default Progress
