import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { createClient, isSupabaseConfigured } from '@/lib/supabase'
import { UserMenu } from '@/components/features/auth/UserMenu'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export const metadata: Metadata = { title: 'Gestão' }

/** Área de gestão da cooperativa. Só para quem tem sessão iniciada. */
export default async function DashboardPage() {
  if (!isSupabaseConfigured()) redirect('/login')

  const supabase = createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Card>
        <CardHeader>
          <CardTitle>Gestão da Montimel</CardTitle>
          <CardDescription>
            Aqui vão ficar a gestão dos produtos, dos conteúdos do site e, mais tarde, das encomendas.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <UserMenu email={user.email ?? ''} />
        </CardContent>
      </Card>
    </div>
  )
}
