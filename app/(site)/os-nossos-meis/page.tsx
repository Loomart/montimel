import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/layout/PageHero'
import { PhotoPlaceholder } from '@/components/layout/PhotoPlaceholder'
import { Photo } from '@/components/layout/Photo'
import { createPublicClient, isSupabaseConfigured } from '@/lib/supabase'
import { sampleHoneys } from '@/lib/content/site'

export const metadata: Metadata = { title: 'Os nossos méis' }

// Atualiza a lista de produtos no máximo de hora a hora.
export const revalidate = 3600

interface Honey {
  name: string
  description: string | null
  weight: string | null
  price?: number | null
  image_url?: string | null
  alt?: string
}

async function getHoneys(): Promise<Honey[]> {
  if (!isSupabaseConfigured()) return sampleHoneys

  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('products')
    .select('name, description, weight, price, image_url')
    .eq('is_active', true)
    .order('is_featured', { ascending: false })
    .order('name')

  if (error || !data?.length) return sampleHoneys
  return data
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(value)

export default async function HoneysPage() {
  const honeys = await getHoneys()

  return (
    <>
      <PageHero
        eyebrow="Os nossos méis"
        title="Méis da região, enfrascados na cooperativa"
        intro="Cada lote é analisado e enfrascado por nós, com a origem identificada no rótulo."
      />

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {honeys.map((honey) => (
            <li key={honey.name} className="overflow-hidden rounded-2xl border border-amber-900/10 bg-white">
              {honey.image_url?.startsWith('/') ? (
                <Photo
                  src={honey.image_url}
                  alt={honey.alt ?? honey.name}
                  className="aspect-square w-full rounded-none"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              ) : honey.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={honey.image_url} alt={honey.name} className="aspect-square w-full object-cover" />
              ) : (
                <PhotoPlaceholder label={honey.name} className="aspect-square w-full rounded-none" />
              )}
              <div className="p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-xl font-semibold">{honey.name}</h2>
                  {honey.weight && <span className="text-sm text-stone-500">{honey.weight}</span>}
                </div>
                {honey.description && <p className="mt-2 leading-relaxed text-stone-700">{honey.description}</p>}
                {typeof honey.price === 'number' && (
                  <p className="mt-4 font-semibold text-amber-800">{formatPrice(honey.price)}</p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 rounded-2xl bg-amber-100/70 p-8 text-center">
          <h2 className="text-2xl font-semibold">Quer encomendar?</h2>
          <p className="mx-auto mt-3 max-w-xl text-stone-700">
            Em breve vai poder comprar diretamente aqui, com pagamento por MB WAY. Até lá, fale connosco
            e tratamos da sua encomenda.
          </p>
          <Link
            href="/contactos"
            className="mt-6 inline-flex rounded-md bg-amber-600 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-700"
          >
            Contactar a cooperativa
          </Link>
        </div>
      </section>
    </>
  )
}
