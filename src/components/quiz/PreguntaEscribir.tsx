'use client'
import { useState, KeyboardEvent } from 'react'
import { Button } from '@/components/ui/Button'

interface PreguntaEscribirProps {
  onResponder: (respuesta: string) => void
  disabled?: boolean
  placeholder?: string
}

export function PreguntaEscribir({ onResponder, disabled, placeholder }: PreguntaEscribirProps) {
  const [valor, setValor] = useState('')

  const handleEnter = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && valor.trim() && !disabled) {
      onResponder(valor.trim())
    }
  }

  return (
    <div className="mt-5 space-y-3">
      <input
        type="text"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
        onKeyDown={handleEnter}
        disabled={disabled}
        placeholder={placeholder ?? 'Escribe tu respuesta...'}
        className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 font-mono text-sm placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors disabled:opacity-50"
        autoFocus
      />
      <Button onClick={() => valor.trim() && onResponder(valor.trim())} disabled={!valor.trim() || disabled}>
        Confirmar
      </Button>
    </div>
  )
}
