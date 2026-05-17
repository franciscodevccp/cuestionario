'use client'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Badge } from '@/components/ui/Badge'
import { nivelLabel } from '@/lib/utils'
import { Trophy, Zap } from 'lucide-react'

interface QuizHeaderProps {
  nivel: string
  preguntaActual: number
  total: number
  puntaje: number
}

export function QuizHeader({ nivel, preguntaActual, total, puntaje }: QuizHeaderProps) {
  const variant = nivel === 'FACIL' ? 'facil' : nivel === 'INTERMEDIO' ? 'intermedio' : 'dificil'

  return (
    <div className="w-full max-w-2xl mx-auto mb-6">
      <div className="flex items-center justify-between mb-3">
        <Badge variant={variant}>{nivelLabel(nivel)}</Badge>
        <div className="flex items-center gap-4">
          <span className="text-slate-400 text-sm">
            {preguntaActual}/{total}
          </span>
          <div className="flex items-center gap-1.5 bg-yellow-500/10 border border-yellow-500/30 rounded-full px-3 py-1">
            <Trophy size={14} className="text-yellow-400" />
            <span className="text-yellow-300 text-sm font-bold">{puntaje}</span>
          </div>
        </div>
      </div>
      <ProgressBar value={preguntaActual} max={total} />
    </div>
  )
}
