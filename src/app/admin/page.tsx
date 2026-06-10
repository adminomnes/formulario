'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { SITE_NAME } from '@/lib/constants'

export default function AdminLogin() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Error al iniciar sesión')
      }

      toast.success('Sesión iniciada')
      router.push('/admin/dashboard')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple/20 via-pink/10 to-gold/20 dark:from-purple/30 dark:via-pink/20 dark:to-gold/10 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold via-purple to-pink flex items-center justify-center text-white font-bold text-sm shadow-2xl shadow-purple/30">
            MTT
          </div>
          <h1 className="text-2xl font-bold">{SITE_NAME}</h1>
          <p className="text-desert dark:text-desert-light text-sm">Panel Administrativo</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-desert-light/20 dark:bg-dark-secondary/30 rounded-2xl p-6 md:p-8 border border-gold/20 space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">Usuario</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background dark:bg-dark/50 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
              placeholder="Usuario administrador"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background dark:bg-dark/50 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
              placeholder="Contraseña"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-gradient-to-r from-gold to-gold-dark text-white font-semibold text-sm hover:from-gold-dark hover:to-gold transition-all shadow-lg shadow-gold/25 disabled:opacity-50"
          >
            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>
        </form>
      </div>
    </div>
  )
}
