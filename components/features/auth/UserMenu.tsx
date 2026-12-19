'use client'

import { LogOut } from 'lucide-react'
import { signOut } from '@/services/auth'
import { Button } from '@/components/ui/button'

interface UserMenuProps {
  email: string
}

/** Mostra o email de quem tem sessão iniciada e o botão para sair. */
export function UserMenu({ email }: UserMenuProps) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-stone-600">
        Sessão iniciada: <strong>{email}</strong>
      </span>
      <Button variant="outline" size="sm" onClick={() => signOut()}>
        <LogOut className="mr-2 h-4 w-4" aria-hidden />
        Sair
      </Button>
    </div>
  )
}
