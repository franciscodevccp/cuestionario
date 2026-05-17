import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  const { nivel, total, nombre } = await req.json()

  try {
    const sesion = await prisma.sesionQuiz.create({
      data: {
        nivel,
        total,
        nombre: nombre || null,
      },
    })

    return NextResponse.json({ sesionId: sesion.id })
  } catch (error) {
    return NextResponse.json({ error: 'Error al crear sesión' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  const { sesionId, puntaje, completada, tiempoSegundos } = await req.json()

  try {
    await prisma.sesionQuiz.update({
      where: { id: sesionId },
      data: { puntaje, completada, tiempoSegundos },
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    return NextResponse.json({ error: 'Error al actualizar sesión' }, { status: 500 })
  }
}
