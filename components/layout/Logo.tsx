/** Marca provisória: um favo de mel. Substituir pelo logótipo da cooperativa. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 2l12 7v14l-12 7-12-7V9z" fill="#d97706" />
      <path d="M16 9l6 3.5v7L16 23l-6-3.5v-7z" fill="#fbbf24" />
    </svg>
  )
}
