'use client'
import { useState, KeyboardEvent } from 'react'
import { Button } from '@/components/ui/Button'

interface PreguntaCompletarProps {
  enunciado: string
  onResponder: (respuesta: string) => void
  disabled?: boolean
}

export function PreguntaCompletar({ enunciado, onResponder, disabled }: PreguntaCompletarProps) {
  const [valor, setValor] = useState('')

  const parts = enunciado.split('________')

  const handleEnter = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && valor.trim() && !disabled) {
      onResponder(valor.trim())
    }
  }

  return (
    <div className="mt-5 space-y-4">
      <div className="bg-slate-800 border border-slate-600 rounded-lg p-4 font-mono text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
        {parts[0]}
        <input
          type="text"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          onKeyDown={handleEnter}
          disabled={disabled}
          placeholder="________"
          className="inline-block bg-transparent border-b-2 border-cyan-500 text-cyan-300 text-center w-32 focus:outline-none placeholder:text-slate-500 mx-1"
          autoFocus
        />
        {parts[1] ?? ''}
      </div>
      <Button onClick={() => valor.trim() && onResponder(valor.trim())} disabled={!valor.trim() || disabled}>
        Confirmar
      </Button>
    </div>
  )
}
