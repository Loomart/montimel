import type { Metadata } from 'next'
import { PageHero } from '@/components/layout/PageHero'
import { site } from '@/lib/content/site'

export const metadata: Metadata = { title: 'Política de privacidade' }

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Política de privacidade" />
      <section className="mx-auto max-w-3xl space-y-6 px-4 py-16 text-lg leading-relaxed text-stone-700 sm:px-6">
        <p className="rounded-md bg-amber-100 p-4 text-base">
          Texto provisório. Este texto tem de ser revisto pela cooperativa (e, se possível, por um
          jurista) antes de o site ser publicado, de acordo com o RGPD.
        </p>
        <h2 className="text-2xl font-semibold">Quem trata os seus dados</h2>
        <p>
          A {site.name} é responsável pelo tratamento dos dados pessoais recolhidos através deste site.
          Pode contactar-nos através de {site.contact.email}.
        </p>
        <h2 className="text-2xl font-semibold">Que dados recolhemos</h2>
        <p>
          Este site não usa cookies de publicidade nem de análise. Só guardamos os dados que nos envia
          diretamente, por exemplo quando nos contacta ou faz uma encomenda.
        </p>
        <h2 className="text-2xl font-semibold">Os seus direitos</h2>
        <p>
          Pode pedir acesso, correção ou eliminação dos seus dados a qualquer momento, e apresentar
          reclamação à Comissão Nacional de Proteção de Dados (CNPD).
        </p>
      </section>
    </>
  )
}
