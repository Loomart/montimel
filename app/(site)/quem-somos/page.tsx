import type { Metadata } from 'next'
import { PageHero } from '@/components/layout/PageHero'
import { Photo } from '@/components/layout/Photo'
import { values } from '@/lib/content/site'

export const metadata: Metadata = { title: 'Quem somos' }

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Quem somos"
        title="Uma cooperativa feita pelos apicultores, para os apicultores"
        intro="Juntámo-nos porque, sozinhos, era difícil dar ao nosso mel o valor que merece. Juntos, cuidamos dele do apiário até à mesa."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:grid-cols-2">
        <div className="space-y-5 text-lg leading-relaxed text-stone-700">
          <h2 className="text-3xl font-semibold">A nossa história</h2>
          <p>
            [Texto provisório] Conte aqui como e quando nasceu a cooperativa, quem a fundou e que
            necessidade da região veio responder.
          </p>
          <p>
            Hoje, os apicultores associados entregam o seu mel na cooperativa. Nós tratamos da análise,
            do enfrascamento, da rotulagem e da venda, para que eles se possam dedicar ao que sabem fazer
            melhor: cuidar das abelhas.
          </p>
        </div>
        <Photo src="/images/apicultores-grupo.jpg" alt="Grupo de apicultores com fato de proteção a observar um quadro de favo" className="aspect-[4/3] w-full" />
      </section>

      <section className="bg-amber-50/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-semibold">Aquilo em que acreditamos</h2>
          <dl className="mt-10 grid gap-8 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title}>
                <dt className="font-display text-xl font-semibold text-stone-900">{v.title}</dt>
                <dd className="mt-2 leading-relaxed text-stone-700">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-3xl font-semibold">Os nossos apicultores</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-700">
          Por trás de cada frasco há apicultores da região. Em breve vamos apresentar aqui alguns deles,
          sempre com a sua autorização.
        </p>
      </section>
    </>
  )
}
