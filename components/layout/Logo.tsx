import Image from 'next/image'
import { cn } from '@/lib/utils/cn'

/** Logótipo da Montimel (hexágono com a abelha). */
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <span className={cn('relative block aspect-[512/475]', className)}>
      <Image src="/images/logo-montimel.png" alt="" fill sizes="96px" priority={priority} className="object-contain" />
    </span>
  )
}
