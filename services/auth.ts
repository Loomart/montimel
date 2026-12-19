'use server'

import { z } from 'zod'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient, isSupabaseConfigured } from '@/lib/supabase'

const credentialsSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Indique a palavra-passe'),
})

export type AuthResult = { error: string } | undefined

/**
 * Inicia sessão com email e palavra-passe.
 * Devolve { error } em vez de lançar exceção, porque em produção o Next.js
 * esconde as mensagens das exceções lançadas por Server Actions.
 */
export async function signIn(email: string, password: string): Promise<AuthResult> {
  const parsed = credentialsSchema.safeParse({ email, password })
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  if (!isSupabaseConfigured()) {
    return { error: 'O Supabase ainda não está configurado (ver .env.example)' }
  }

  const supabase = createClient()
  const { error } = await supabase.auth.signInWithPassword({ email: parsed.data.email!, password: parsed.data.password! })

  if (error) {
    return { error: 'Email ou palavra-passe incorretos' }
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function signOut() {
  const supabase = createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/login')
}

export async function getCurrentUser() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
}
