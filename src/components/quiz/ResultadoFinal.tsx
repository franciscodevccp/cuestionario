'use client'
import { motion } from 'framer-motion'
import { Trophy, RotateCcw, Home, CheckCircle, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { nivelLabel, nivelColor } from '@/lib/utils'
import type { RespuestaGuardada, Pregunta } from '@/types/quiz'

interface ResultadoFinalProps {
  nivel: string
  puntaje: number
  puntajeMaximo: number
  respuestas: RespuestaGuardada[]
  preguntas: Pregunta[]
  onReintentar: () => void
  onHome: () => void
}

export function ResultadoFinal({ nivel, puntaje, puntajeMaximo, respuestas, preguntas, onReintentar, onHome }: ResultadoFinalProps) {
  const correctas = respuestas.filter((r) => r.correcta).length
  const porcentaje = Math.round((puntaje / puntajeMaximo) * 100)

  const mensaje = porcentaje >= 90
    ? { texto: '¡Excelente! Dominas el enrutamiento estático.', color: 'text-green-400' }
    : porcentaje >= 70
    ? { texto: '¡Muy bien! Tienes buenas bases.', color: 'text-blue-400' }
    : porcentaje >= 50
    ? { texto: 'Bien, pero hay conceptos que repasar.', color: 'text-yellow-400' }
    : { texto: 'Necesitas repasar los conceptos fundamentales.', color: 'text-red-400' }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl"
      >
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 text-center mb-6">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-yellow-500/10 rounded-full border border-yellow-500/30">
              <Trophy size={40} className="text-yellow-400" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-1">Resultados</h1>
          <p className={`text-sm font-semibold mb-6 ${nivelColor(nivel)}`}>
            Nivel {nivelLabel(nivel)}
          </p>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-slate-700 rounded-xl p-4">
              <p className="text-3xl font-bold text-white">{puntaje}</p>
              <p className="text-slate-400 text-xs mt-1">Puntos</p>
            </div>
            <div className="bg-slate-700 rounded-xl p-4">
              <p className="text-3xl font-bold text-green-400">{correctas}</p>
              <p className="text-slate-400 text-xs mt-1">Correctas</p>
            </div>
            <div className="bg-slate-700 rounded-xl p-4">
              <p className="text-3xl font-bold text-cyan-400">{porcentaje}%</p>
              <p className="text-slate-400 text-xs mt-1">Puntaje</p>
            </div>
          </div>

          <p className={`text-lg font-semibold mb-6 ${mensaje.color}`}>{mensaje.texto}</p>

          <div className="flex gap-3 justify-center">
            <Button onClick={onHome} variant="secondary" size="md">
              <Home size={16} className="mr-2 inline" />
              Inicio
            </Button>
            <Button onClick={onReintentar} variant="primary" size="md">
              <RotateCcw size={16} className="mr-2 inline" />
              Intentar de nuevo
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-slate-400 text-sm font-semibold mb-3">Detalle de respuestas</h2>
          {preguntas.map((pregunta, i) => {
            const resp = respuestas[i]
            if (!resp) return null
            return (
              <div
                key={pregunta.id}
                className={`flex items-start gap-3 bg-slate-800 border rounded-lg p-3 ${
                  resp.correcta ? 'border-green-500/30' : 'border-red-500/30'
                }`}
              >
                {resp.correcta ? (
                  <CheckCircle size={16} className="text-green-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-slate-300 text-sm truncate">{pregunta.enunciado.split('\n')[0]}</p>
                  {!resp.correcta && (
                    <p className="text-slate-500 text-xs mt-0.5">
                      Correcta: <span className="text-cyan-400 font-mono">{pregunta.respuesta}</span>
                    </p>
                  )}
                </div>
                <span className={`text-xs font-semibold shrink-0 ${resp.correcta ? 'text-green-400' : 'text-slate-500'}`}>
                  +{resp.puntos}
                </span>
              </div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}
