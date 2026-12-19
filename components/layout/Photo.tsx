import Image from 'next/image'
import { cn } from '@/lib/utils/cn'

interface PhotoProps {
  src: string
  alt: string
  className?: string
  /** Larguras para o browser escolher o tamanho certo da imagem. */
  sizes?: string
  priority?: boolean
}

/** Fotografia que preenche o seu contentor (definir o tamanho/aspeto em className). */
export function Photo({ src, alt, className, sizes = '(min-width: 768px) 50vw, 100vw', priority }: PhotoProps) {
  return (
    <div className={cn('relative overflow-hidden rounded-2xl bg-amber-100', className)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  )
}
