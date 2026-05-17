import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

function normalizar(texto: string) {
  return texto.trim().toLowerCase().replace(/\s+/g, ' ')
}

export async function POST(req: NextRequest) {
  const { preguntaId, respuestaDada, sesionId, usoPista } = await req.json()

  try {
    const pregunta = await prisma.pregunta.findUnique({ where: { id: preguntaId } })

    if (!pregunta) {
      return NextResponse.json({ error: 'Pregunta no encontrada' }, { status: 404 })
    }

    let correcta = false

    if (pregunta.tipo === 'ORDENAR') {
      try {
        const dada = JSON.parse(respuestaDada)
        const correctaArr = JSON.parse(pregunta.respuesta)
        correcta = JSON.stringify(dada) === JSON.stringify(correctaArr)
      } catch {
        correcta = false
      }
    } else {
      correcta = normalizar(respuestaDada) === normalizar(pregunta.respuesta)
    }

    const puntosBase = pregunta.puntos
    const puntos = correcta ? (usoPista ? Math.floor(puntosBase / 2) : puntosBase) : 0

    if (sesionId) {
      await prisma.respuestaUsuario.create({
        data: {
          sesionId,
          preguntaId,
          respuestaDada,
          correcta,
        },
      })
    }

    return NextResponse.json({
      correcta,
      respuestaCorrecta: pregunta.respuesta,
      explicacion: pregunta.explicacion,
      puntos,
    })
  } catch (error) {
    return NextResponse.json({ error: 'Error al verificar respuesta' }, { status: 500 })
  }
}
