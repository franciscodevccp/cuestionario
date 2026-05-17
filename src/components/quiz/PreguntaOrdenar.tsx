'use client'
import { useState } from 'react'
import { Reorder } from 'framer-motion'
import { GripVertical } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface PreguntaOrdenarProps {
  opciones: string[]
  onResponder: (respuesta: string) => void
  disabled?: boolean
}

export function PreguntaOrdenar({ opciones, onResponder, disabled }: PreguntaOrdenarProps) {
  const [items, setItems] = useState<string[]>([...opciones].sort(() => Math.random() - 0.5))

  const handleConfirmar = () => {
    onResponder(JSON.stringify(items))
  }

  return (
    <div className="mt-5 space-y-3">
      <p className="text-slate-500 text-xs">Arrastra para ordenar los comandos correctamente</p>
      <Reorder.Group axis="y" values={items} onReorder={setItems} className="space-y-2">
        {items.map((item) => (
          <Reorder.Item
            key={item}
            value={item}
            className={`flex items-center gap-3 bg-slate-800 border border-slate-600 rounded-lg px-3 py-2.5 select-none hover:border-slate-400 transition-colors ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-grab active:cursor-grabbing'}`}
          >
            <GripVertical size={16} className="text-slate-500 shrink-0" />
            <code className="text-cyan-300 text-sm font-mono">{item}</code>
          </Reorder.Item>
        ))}
      </Reorder.Group>
      <Button onClick={handleConfirmar} disabled={disabled}>
        Confirmar orden
      </Button>
    </div>
  )
}
