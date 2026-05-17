'use client'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

interface PreguntaVerdaderoFalsoProps {
  onResponder: (respuesta: string) => void
  disabled?: boolean
}

export function PreguntaVerdaderoFalso({ onResponder, disabled }: PreguntaVerdaderoFalsoProps) {
  const [seleccionada, setSeleccionada] = useState<string | null>(null)

  return (
    <div className="mt-5 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {['Verdadero', 'Falso'].map((opcion) => (
          <button
            key={opcion}
            onClick={() => !disabled && setSeleccionada(opcion)}
            disabled={disabled}
            className={cn(
              'py-5 rounded-xl border-2 font-bold text-lg transition-all duration-150',
              seleccionada === opcion
                ? opcion === 'Verdadero'
                  ? 'bg-green-500/20 border-green-500 text-green-300'
                  : 'bg-red-500/20 border-red-500 text-red-300'
                : 'bg-slate-800 border-slate-600 text-slate-300 hover:border-slate-400',
              disabled && 'cursor-not-allowed'
            )}
          >
            {opcion === 'Verdadero' ? '✓ Verdadero' : '✗ Falso'}
          </button>
        ))}
      </div>
      <Button onClick={() => seleccionada && onResponder(seleccionada)} disabled={!seleccionada || disabled}>
        Confirmar
      </Button>
    </div>
  )
}
