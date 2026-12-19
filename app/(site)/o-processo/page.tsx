import type { Metadata } from 'next'
import { PageHero } from '@/components/layout/PageHero'
import { Photo } from '@/components/layout/Photo'
import { processSteps } from '@/lib/content/site'

export const metadata: Metadata = { title: 'Do apicultor ao frasco' }

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="O processo"
        title="Do apicultor ao frasco"
        intro="Acompanhe o caminho que o mel faz desde o momento em que o apicultor o entrega na cooperativa até chegar, enfrascado e rotulado, à sua mesa."
      />

      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <ol className="relative space-y-16 border-l-2 border-amber-300 pl-8 sm:pl-12">
          {processSteps.map((step, i) => (
            <li key={step.title} className="relative">
              <span
                className="absolute -left-[3.05rem] flex h-10 w-10 items-center justify-center rounded-full bg-amber-600 font-display text-lg font-semibold text-white ring-8 ring-cream sm:-left-[4.05rem]"
                aria-hidden
              >
                {i + 1}
              </span>
              <h2 className="text-2xl font-semibold">{step.title}</h2>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-stone-700">{step.text}</p>
              <Photo src={step.image} alt={step.alt} className="mt-6 aspect-[16/9] w-full" sizes="(min-width: 896px) 768px, 100vw" />
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
