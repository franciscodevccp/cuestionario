import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'facil' | 'intermedio' | 'dificil' | 'default'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border',
        {
          'bg-green-500/20 text-green-300 border-green-500/40': variant === 'facil',
          'bg-blue-500/20 text-blue-300 border-blue-500/40': variant === 'intermedio',
          'bg-red-500/20 text-red-300 border-red-500/40': variant === 'dificil',
          'bg-slate-500/20 text-slate-300 border-slate-500/40': variant === 'default',
        },
        className
      )}
    >
      {children}
    </span>
  )
}
