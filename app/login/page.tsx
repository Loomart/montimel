import type { Metadata } from 'next'
import Link from 'next/link'
import { LoginForm } from '@/components/features/auth/LoginForm'

export const metadata: Metadata = { title: 'Área de gestão' }

export default function LoginPage() {
  return (
    <div className="honeycomb flex min-h-screen flex-col items-center justify-center gap-6 px-4">
      <LoginForm />
      <Link href="/" className="text-sm text-stone-600 hover:text-amber-800">
        ← Voltar ao site
      </Link>
    </div>
  )
}
