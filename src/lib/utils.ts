import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function nivelLabel(nivel: string) {
  const map: Record<string, string> = {
    FACIL: 'Fácil',
    INTERMEDIO: 'Intermedio',
    DIFICIL: 'Difícil',
  }
  return map[nivel] ?? nivel
}

export function nivelColor(nivel: string) {
  const map: Record<string, string> = {
    FACIL: 'text-green-400',
    INTERMEDIO: 'text-blue-400',
    DIFICIL: 'text-red-400',
  }
  return map[nivel] ?? 'text-gray-400'
}

export function nivelBg(nivel: string) {
  const map: Record<string, string> = {
    FACIL: 'bg-green-500/20 border-green-500/40',
    INTERMEDIO: 'bg-blue-500/20 border-blue-500/40',
    DIFICIL: 'bg-red-500/20 border-red-500/40',
  }
  return map[nivel] ?? 'bg-gray-500/20 border-gray-500/40'
}
