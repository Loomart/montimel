import { Camera } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

/**
 * Espaço reservado para uma fotografia real da cooperativa.
 * Substituir por <Image> do next/image quando houver fotografias.
 */
export function PhotoPlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-amber-200 via-amber-300 to-amber-500 p-6 text-center text-amber-950/70',
        className
      )}
      role="img"
      aria-label={`Fotografia: ${label}`}
    >
      <Camera className="h-8 w-8" aria-hidden />
      <span className="text-sm font-medium">{label}</span>
    </div>
  )
}
