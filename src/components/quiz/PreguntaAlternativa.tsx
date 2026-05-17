'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

interface PreguntaAlternativaProps {
  opciones: string[]
  onResponder: (respuesta: string) => void
  disabled?: boolean
}

export function PreguntaAlternativa({ opciones, onResponder, disabled }: PreguntaAlternativaProps) {
  const [seleccionada, setSeleccionada] = useState<string | null>(null)

  const handleConfirmar = () => {
    if (seleccionada) onResponder(seleccionada)
  }

  return (
    <div className="mt-5 space-y-3">
      {opciones.map((opcion, i) => (
        <motion.button
          key={i}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.06 }}
          onClick={() => !disabled && setSeleccionada(opcion)}
          disabled={disabled}
          className={cn(
            'w-full text-left px-4 py-3 rounded-lg border transition-all duration-150 font-mono text-sm',
            seleccionada === opcion
              ? 'bg-cyan-500/20 border-cyan-500 text-cyan-100'
              : 'bg-slate-800 border-slate-600 text-slate-300 hover:border-slate-400 hover:bg-slate-700',
            disabled && 'cursor-not-allowed'
          )}
        >
          <span className="text-slate-500 mr-3 select-none">{String.fromCharCode(65 + i)}.</span>
          {opcion}
        </motion.button>
      ))}
      <div className="pt-2">
        <Button onClick={handleConfirmar} disabled={!seleccionada || disabled} size="md">
          Confirmar respuesta
        </Button>
      </div>
    </div>
  )
}
