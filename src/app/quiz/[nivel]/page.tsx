import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { QuizContainer } from '@/components/quiz/QuizContainer'
import type { Pregunta } from '@/types/quiz'

const NIVEL_MAP: Record<string, string> = {
  facil: 'FACIL',
  intermedio: 'INTERMEDIO',
  dificil: 'DIFICIL',
}

interface PageProps {
  params: Promise<{ nivel: string }>
}

export default async function QuizPage({ params }: PageProps) {
  const { nivel: nivelParam } = await params
  const nivel = NIVEL_MAP[nivelParam.toLowerCase()]

  if (!nivel) notFound()

  const preguntasRaw = await prisma.pregunta.findMany({
    where: { activa: true, nivel: nivel as any },
    take: 15,
    orderBy: { id: 'asc' },
  })

  const preguntas: Pregunta[] = preguntasRaw
    .sort(() => Math.random() - 0.5)
    .map((p) => ({
      id: p.id,
      tema: p.tema as any,
      nivel: p.nivel as any,
      tipo: p.tipo as any,
      enunciado: p.enunciado,
      pista: p.pista ?? undefined,
      explicacion: p.explicacion,
      puntos: p.puntos,
      opciones: p.opciones ? (JSON.parse(p.opciones as string) as string[]) : undefined,
      respuesta: p.respuesta,
    }))

  if (preguntas.length === 0) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-slate-400">
        No hay preguntas disponibles para este nivel.
      </div>
    )
  }

  return <QuizContainer nivel={nivel} preguntas={preguntas} />
}
