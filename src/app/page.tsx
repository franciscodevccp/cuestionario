'use client'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Network, Zap, Shield, Trophy } from 'lucide-react'

const niveles = [
  {
    id: 'FACIL',
    label: 'Fácil',
    icon: '🟢',
    descripcion: 'Conceptos básicos, cables, IPs, comandos fundamentales',
    preguntas: '~15 preguntas',
    puntosPorPregunta: '10 pts',
    color: 'border-green-500/40 hover:border-green-500 bg-green-500/5 hover:bg-green-500/10',
    badge: 'text-green-300',
  },
  {
    id: 'INTERMEDIO',
    label: 'Intermedio',
    icon: '🔵',
    descripcion: 'Rutas estáticas, subnetting, Packet Tracer, verificación',
    preguntas: '~15 preguntas',
    puntosPorPregunta: '20 pts',
    color: 'border-blue-500/40 hover:border-blue-500 bg-blue-500/5 hover:bg-blue-500/10',
    badge: 'text-blue-300',
  },
  {
    id: 'DIFICIL',
    label: 'Difícil',
    icon: '🔴',
    descripcion: 'Topologías complejas, troubleshooting, rutas multi-salto',
    preguntas: '~15 preguntas',
    puntosPorPregunta: '30 pts',
    color: 'border-red-500/40 hover:border-red-500 bg-red-500/5 hover:bg-red-500/10',
    badge: 'text-red-300',
  },
]

export default function Home() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-cyan-500/10 rounded-2xl border border-cyan-500/30">
            <Network size={36} className="text-cyan-400" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-white mb-2">Quiz Redes</h1>
        <p className="text-slate-400 text-lg">Enrutamiento Estático — Cisco IOS / Packet Tracer</p>
        <p className="text-slate-600 text-sm mt-1">Redes y Telecomunicaciones 2026</p>
      </motion.div>

      <div className="w-full max-w-2xl grid gap-4">
        {niveles.map((nivel, i) => (
          <motion.button
            key={nivel.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => router.push(`/quiz/${nivel.id.toLowerCase()}`)}
            className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-200 ${nivel.color}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{nivel.icon}</span>
                <div>
                  <h2 className={`text-xl font-bold ${nivel.badge}`}>{nivel.label}</h2>
                  <p className="text-slate-400 text-sm mt-0.5">{nivel.descripcion}</p>
                </div>
              </div>
              <div className="text-right shrink-0 ml-4">
                <p className="text-slate-300 text-sm font-semibold">{nivel.puntosPorPregunta}</p>
                <p className="text-slate-600 text-xs">{nivel.preguntas}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 flex gap-6 text-slate-600 text-sm"
      >
        <span className="flex items-center gap-1.5">
          <Zap size={14} className="text-yellow-500" />
          Pistas disponibles (−50% pts)
        </span>
        <span className="flex items-center gap-1.5">
          <Trophy size={14} className="text-yellow-500" />
          100 preguntas totales
        </span>
      </motion.div>
    </div>
  )
}
