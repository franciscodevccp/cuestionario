'use client'
import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { QuizHeader } from './QuizHeader'
import { PistasPanel } from './PistasPanel'
import { FeedbackCard } from './FeedbackCard'
import { PreguntaAlternativa } from './PreguntaAlternativa'
import { PreguntaVerdaderoFalso } from './PreguntaVerdaderoFalso'
import { PreguntaEscribir } from './PreguntaEscribir'
import { PreguntaCompletar } from './PreguntaCompletar'
import { PreguntaOrdenar } from './PreguntaOrdenar'
import { ResultadoFinal } from './ResultadoFinal'
import type { Pregunta, RespuestaGuardada, ResultadoRespuesta } from '@/types/quiz'

interface QuizContainerProps {
  nivel: string
  preguntas: Pregunta[]
}

export function QuizContainer({ nivel, preguntas }: QuizContainerProps) {
  const router = useRouter()
  const [sesionId, setSesionId] = useState<number | null>(null)
  const [index, setIndex] = useState(0)
  const [puntaje, setPuntaje] = useState(0)
  const [respuestas, setRespuestas] = useState<RespuestaGuardada[]>([])
  const [resultado, setResultado] = useState<ResultadoRespuesta | null>(null)
  const [cargando, setCargando] = useState(false)
  const [pistaRevelada, setPistaRevelada] = useState(false)
  const [completado, setCompletado] = useState(false)

  const preguntaActual = preguntas[index]
  const puntajeMaximo = preguntas.reduce((sum, p) => sum + p.puntos, 0)

  useEffect(() => {
    fetch('/api/sesion', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nivel, total: preguntas.length }),
    })
      .then((r) => r.json())
      .then((d) => setSesionId(d.sesionId))
      .catch(() => {})
  }, [nivel, preguntas.length])

  const handleResponder = useCallback(
    async (respuestaDada: string) => {
      if (cargando || resultado) return
      setCargando(true)

      const res = await fetch('/api/respuestas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          preguntaId: preguntaActual.id,
          respuestaDada,
          sesionId,
          usoPista: pistaRevelada,
        }),
      })
      const data: ResultadoRespuesta = await res.json()
      setResultado(data)
      setPuntaje((p) => p + data.puntos)
      setRespuestas((r) => [
        ...r,
        {
          preguntaId: preguntaActual.id,
          respuestaDada,
          correcta: data.correcta,
          puntos: data.puntos,
          usoPista: pistaRevelada,
        },
      ])
      setCargando(false)
    },
    [cargando, resultado, preguntaActual, sesionId, pistaRevelada]
  )

  const handleSiguiente = useCallback(async () => {
    const esUltima = index === preguntas.length - 1

    if (esUltima) {
      if (sesionId) {
        await fetch('/api/sesion', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sesionId,
            puntaje: puntaje + (resultado?.puntos ?? 0),
            completada: true,
            tiempoSegundos: null,
          }),
        }).catch(() => {})
      }
      setCompletado(true)
      return
    }

    setIndex((i) => i + 1)
    setResultado(null)
    setPistaRevelada(false)
  }, [index, preguntas.length, sesionId, puntaje, resultado])

  if (completado) {
    return (
      <ResultadoFinal
        nivel={nivel}
        puntaje={puntaje}
        puntajeMaximo={puntajeMaximo}
        respuestas={respuestas}
        preguntas={preguntas}
        onReintentar={() => {
          setIndex(0)
          setPuntaje(0)
          setRespuestas([])
          setResultado(null)
          setPistaRevelada(false)
          setCompletado(false)
        }}
        onHome={() => router.push('/')}
      />
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-start justify-center p-4 pt-8">
      <div className="w-full max-w-2xl">
        <QuizHeader
          nivel={nivel}
          preguntaActual={index + 1}
          total={preguntas.length}
          puntaje={puntaje}
          onHome={() => router.push('/')}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="bg-slate-800 border border-slate-700 rounded-2xl p-6"
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">
                {preguntaActual.tipo.replace('_', ' ')}
              </span>
              <span className="text-xs text-slate-500">{preguntaActual.puntos} pts</span>
            </div>

            <p className="text-slate-100 text-lg leading-relaxed whitespace-pre-wrap">
              {preguntaActual.enunciado}
            </p>

            {!resultado && (
              <PistasPanel
                pista={preguntaActual.pista}
                puntos={preguntaActual.puntos}
                onReveal={() => setPistaRevelada(true)}
                revealed={pistaRevelada}
              />
            )}

            {!resultado && (
              <>
                {preguntaActual.tipo === 'ALTERNATIVA' && preguntaActual.opciones && (
                  <PreguntaAlternativa
                    opciones={preguntaActual.opciones}
                    onResponder={handleResponder}
                    disabled={cargando}
                  />
                )}
                {preguntaActual.tipo === 'VERDADERO_FALSO' && (
                  <PreguntaVerdaderoFalso onResponder={handleResponder} disabled={cargando} />
                )}
                {preguntaActual.tipo === 'ESCRIBIR' && (
                  <PreguntaEscribir onResponder={handleResponder} disabled={cargando} />
                )}
                {preguntaActual.tipo === 'COMPLETAR' && (
                  <PreguntaCompletar
                    enunciado={preguntaActual.enunciado}
                    onResponder={handleResponder}
                    disabled={cargando}
                  />
                )}
                {preguntaActual.tipo === 'ORDENAR' && preguntaActual.opciones && (
                  <PreguntaOrdenar
                    opciones={preguntaActual.opciones}
                    onResponder={handleResponder}
                    disabled={cargando}
                  />
                )}
              </>
            )}

            {resultado && (
              <FeedbackCard
                correcta={resultado.correcta}
                respuestaCorrecta={resultado.respuestaCorrecta}
                explicacion={resultado.explicacion}
                puntos={resultado.puntos}
                onSiguiente={handleSiguiente}
                esUltima={index === preguntas.length - 1}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
