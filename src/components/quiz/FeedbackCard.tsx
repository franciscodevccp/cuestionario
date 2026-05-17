'use client'
import { motion } from 'framer-motion'
import { CheckCircle, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface FeedbackCardProps {
  correcta: boolean
  respuestaCorrecta: string
  explicacion: string
  puntos: number
  onSiguiente: () => void
  esUltima: boolean
}

export function FeedbackCard({ correcta, respuestaCorrecta, explicacion, puntos, onSiguiente, esUltima }: FeedbackCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mt-4 rounded-xl border p-4 ${
        correcta
          ? 'bg-green-500/10 border-green-500/40'
          : 'bg-red-500/10 border-red-500/40'
      }`}
    >
      <div className="flex items-start gap-3">
        {correcta ? (
          <CheckCircle size={22} className="text-green-400 shrink-0 mt-0.5" />
        ) : (
          <XCircle size={22} className="text-red-400 shrink-0 mt-0.5" />
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <p className={`font-semibold ${correcta ? 'text-green-300' : 'text-red-300'}`}>
              {correcta ? `¡Correcto! +${puntos} pts` : 'Incorrecto'}
            </p>
          </div>
          {!correcta && (() => {
            let parsed: string[] | null = null
            try { parsed = JSON.parse(respuestaCorrecta); if (!Array.isArray(parsed)) parsed = null } catch {}
            return parsed ? (
              <div className="mb-2">
                <p className="text-slate-300 text-sm mb-1">Respuesta correcta:</p>
                <ol className="space-y-1">
                  {parsed.map((cmd, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-slate-500 text-xs w-5 text-right shrink-0">{i + 1}.</span>
                      <code className="bg-slate-700 px-1.5 py-0.5 rounded text-cyan-300 text-xs font-mono">{cmd}</code>
                    </li>
                  ))}
                </ol>
              </div>
            ) : (
              <p className="text-slate-300 text-sm mb-2">
                Respuesta correcta:{' '}
                <code className="bg-slate-700 px-1.5 py-0.5 rounded text-cyan-300 text-xs font-mono">
                  {respuestaCorrecta}
                </code>
              </p>
            )
          })()}
          <p className="text-slate-400 text-sm">{explicacion}</p>
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <Button onClick={onSiguiente} variant={correcta ? 'success' : 'primary'}>
          {esUltima ? 'Ver resultados' : 'Siguiente →'}
        </Button>
      </div>
    </motion.div>
  )
}
