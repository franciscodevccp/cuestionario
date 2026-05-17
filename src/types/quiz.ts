export type Nivel = 'FACIL' | 'INTERMEDIO' | 'DIFICIL'
export type TipoPregunta = 'ALTERNATIVA' | 'ESCRIBIR' | 'ORDENAR' | 'COMPLETAR' | 'VERDADERO_FALSO'
export type Tema =
  | 'CONCEPTOS_BASICOS'
  | 'SUBNETTING'
  | 'PACKET_TRACER'
  | 'COMANDOS_IOS'
  | 'ENRUTAMIENTO_ESTATICO'
  | 'VERIFICACION'
  | 'TROUBLESHOOTING'

export interface Pregunta {
  id: number
  tema: Tema
  nivel: Nivel
  tipo: TipoPregunta
  enunciado: string
  pista?: string
  explicacion: string
  puntos: number
  opciones?: string[]
  respuesta: string
}

export interface RespuestaGuardada {
  preguntaId: number
  respuestaDada: string
  correcta: boolean
  puntos: number
  usoPista: boolean
}

export interface EstadoQuiz {
  sesionId: number | null
  preguntaActual: number
  puntaje: number
  respuestas: RespuestaGuardada[]
  completado: boolean
  tiempoInicio: Date
}

export interface ResultadoRespuesta {
  correcta: boolean
  respuestaCorrecta: string
  explicacion: string
  puntos: number
}
