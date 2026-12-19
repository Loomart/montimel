interface PageHeroProps {
  eyebrow?: string
  title: string
  intro?: string
}

/** Cabeçalho das páginas interiores. */
export function PageHero({ eyebrow, title, intro }: PageHeroProps) {
  return (
    <section className="honeycomb border-b border-amber-900/10 bg-amber-50/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        {eyebrow && (
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">{eyebrow}</p>
        )}
        <h1 className="mt-2 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700">{intro}</p>}
      </div>
    </section>
  )
}
