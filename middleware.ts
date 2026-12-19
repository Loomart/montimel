import { NextResponse, type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/supabaseMiddlewareHelpers'

export async function middleware(request: NextRequest) {
  // Sem Supabase configurado (ex.: em desenvolvimento só com as páginas públicas),
  // deixa passar tudo; as páginas protegidas voltam a verificar a sessão.
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return NextResponse.next()
  }
  return updateSession(request)
}

export const config = {
  // Só as rotas que precisam de sessão: as páginas públicas não passam pelo Supabase.
  matcher: ['/dashboard/:path*', '/login'],
}
