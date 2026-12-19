import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { processSteps, site, values } from '@/lib/content/site'
import { Photo } from '@/components/layout/Photo'

export default function HomePage() {
  return (
    <>
      {/* Apresentação */}
      <section className="honeycomb">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2 md:py-28">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">{site.tagline}</p>
            <h1 className="mt-3 text-5xl font-semibold leading-[1.05] sm:text-6xl">
              O mel do Alto Tâmega, feito por muitas mãos.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-700">{site.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/o-processo"
                className="inline-flex items-center gap-2 rounded-md bg-amber-600 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-700"
              >
                Do apicultor ao frasco <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/quem-somos"
                className="inline-flex items-center rounded-md border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 hover:bg-stone-50"
              >
                Conhecer a cooperativa
              </Link>
            </div>
          </div>
          <Photo src="/images/apicultor-quadro.jpg" alt="Apicultor a segurar um quadro de favo junto às colmeias" className="aspect-[4/5] w-full" priority />
        </div>
      </section>

      {/* Propósito */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">O nosso propósito</p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Valorizar o trabalho de quem cuida das abelhas</h2>
          <p className="mt-4 text-lg leading-relaxed text-stone-700">
            A cooperativa existe para que cada apicultor, pequeno ou grande, tenha onde entregar o seu mel
            com confiança e receba um preço justo por ele.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-amber-900/10 bg-white p-6">
              <h3 className="text-xl font-semibold">{v.title}</h3>
              <p className="mt-3 leading-relaxed text-stone-700">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Processo em resumo */}
      <section className="bg-stone-900 text-stone-200">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">Como trabalhamos</p>
              <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Do apiário ao frasco</h2>
            </div>
            <Link href="/o-processo" className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300">
              Ver o processo completo <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.slice(0, 4).map((step, i) => (
              <li key={step.title} className="bg-stone-900 p-6">
                <span className="font-display text-4xl font-semibold text-amber-400">{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Méis */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2">
        <Photo src="/images/frasco-favo.jpg" alt="Frasco de mel com uma colher de mel" className="aspect-[4/3] w-full" />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">Os nossos méis</p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Cada mel conta a paisagem de onde vem</h2>
          <p className="mt-4 text-lg leading-relaxed text-stone-700">
            Conforme a época e as flores, os nossos apicultores produzem méis com cores e sabores muito
            diferentes. Conheça os que temos disponíveis.
          </p>
          <Link
            href="/os-nossos-meis"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-amber-600 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-700"
          >
            Ver os méis <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  )
}
