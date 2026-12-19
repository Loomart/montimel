import type { Metadata } from 'next'
import { PageHero } from '@/components/layout/PageHero'
import { photoCredits } from '@/lib/content/site'

export const metadata: Metadata = { title: 'Créditos das fotografias' }

export default function CreditsPage() {
  return (
    <>
      <PageHero title="Créditos das fotografias" intro="As fotografias deste site são do Unsplash e usadas ao abrigo da licença Unsplash." />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <ul className="divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
          {photoCredits.map((c) => (
            <li key={c.file} className="flex justify-between gap-4 px-5 py-3 text-sm">
              <span className="text-stone-600">{c.file}</span>
              <a href={c.url} className="font-medium text-stone-900 hover:text-amber-800" rel="noopener noreferrer" target="_blank">
                {c.author}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
