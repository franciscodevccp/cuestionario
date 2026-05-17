'use client'
import { useState } from 'react'
import { Lightbulb } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface PistasPanelProps {
  pista?: string
  puntos: number
  onReveal: () => void
  revealed: boolean
}

export function PistasPanel({ pista, puntos, onReveal, revealed }: PistasPanelProps) {
  if (!pista) return null

  return (
    <div className="mt-4">
      {!revealed ? (
        <button
          onClick={onReveal}
          className="flex items-center gap-2 text-yellow-400/70 hover:text-yellow-300 text-sm transition-colors"
        >
          <Lightbulb size={16} />
          Ver pista (-{Math.floor(puntos / 2)} pts)
        </button>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 mt-2"
          >
            <Lightbulb size={16} className="text-yellow-400 mt-0.5 shrink-0" />
            <p className="text-yellow-200 text-sm">{pista}</p>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  )
}
