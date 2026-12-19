import type { Metadata } from 'next'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { PageHero } from '@/components/layout/PageHero'
import { site } from '@/lib/content/site'

export const metadata: Metadata = { title: 'Contactos' }

export default function ContactPage() {
  const { contact } = site
  const items = [
    { icon: MapPin, label: 'Morada', value: contact.address.join(', ') },
    { icon: Phone, label: 'Telefone', value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}` },
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: Clock, label: 'Horário', value: contact.hours },
  ]

  return (
    <>
      <PageHero
        eyebrow="Contactos"
        title="Fale connosco"
        intro="É apicultor e quer juntar-se à cooperativa? Quer encomendar mel ou visitar-nos? Estamos aqui."
      />
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <ul className="grid gap-6 sm:grid-cols-2">
          {items.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="flex gap-4 rounded-2xl border border-amber-900/10 bg-white p-6">
              <Icon className="mt-1 h-6 w-6 shrink-0 text-amber-700" aria-hidden />
              <div>
                <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-stone-500">{label}</h2>
                {href ? (
                  <a href={href} className="mt-1 block text-lg text-stone-900 hover:text-amber-800">
                    {value}
                  </a>
                ) : (
                  <p className="mt-1 text-lg text-stone-900">{value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
