import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const nivel = searchParams.get('nivel')
  const cantidad = parseInt(searchParams.get('cantidad') || '15')

  try {
    const preguntas = await prisma.pregunta.findMany({
      where: {
        activa: true,
        ...(nivel && { nivel: nivel as any }),
      },
      take: cantidad,
      orderBy: { id: 'asc' },
    })

    const mezcladas = [...preguntas].sort(() => Math.random() - 0.5)

    return NextResponse.json(mezcladas)
  } catch (error) {
    return NextResponse.json({ error: 'Error al obtener preguntas' }, { status: 500 })
  }
}
