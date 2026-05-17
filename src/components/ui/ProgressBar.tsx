'use client'
import { motion } from 'framer-motion'

interface ProgressBarProps {
  value: number
  max: number
  className?: string
}

export function ProgressBar({ value, max, className }: ProgressBarProps) {
  const pct = Math.min(100, Math.round((value / max) * 100))

  return (
    <div className={`w-full bg-slate-700 rounded-full h-2 overflow-hidden ${className ?? ''}`}>
      <motion.div
        className="h-full bg-cyan-500 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      />
    </div>
  )
}
