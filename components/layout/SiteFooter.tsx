import Link from 'next/link'
import { nav, site } from '@/lib/content/site'
import { Logo } from './Logo'

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-stone-900 text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <Logo className="h-14" />
            <span className="font-display text-xl font-semibold text-white">{site.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{site.description}</p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-white">Explorar</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-amber-400">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-white">Contactos</h2>
          <address className="mt-4 space-y-1 text-sm not-italic">
            {site.contact.address.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="pt-2">
              <a href={`mailto:${site.contact.email}`} className="hover:text-amber-400">
                {site.contact.email}
              </a>
            </p>
            <p>{site.contact.phone}</p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs sm:flex-row sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} {site.legalName}. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <Link href="/privacidade" className="hover:text-amber-400">
              Privacidade
            </Link>
            <Link href="/creditos" className="hover:text-amber-400">
              Créditos
            </Link>
            <Link href="/login" className="hover:text-amber-400">
              Área de gestão
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
