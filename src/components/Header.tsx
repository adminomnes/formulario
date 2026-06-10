'use client'

import Link from 'next/link'
import { ThemeToggle } from './ThemeToggle'
import { SITE_NAME } from '@/lib/constants'

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-gold/10">
      <div className="max-w-6xl mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-gold via-purple to-pink flex items-center justify-center text-white font-bold text-xs">
            MTT
          </div>
          <span className="font-bold text-sm md:text-base text-foreground hidden sm:block">
            {SITE_NAME}
          </span>
        </Link>

        <nav className="flex items-center gap-2 md:gap-6">
          <Link
            href="/"
            className="text-xs md:text-sm text-desert dark:text-desert-light hover:text-gold transition-colors"
          >
            Inicio
          </Link>
          <Link
            href="/inscripcion"
            className="text-xs md:text-sm text-desert dark:text-desert-light hover:text-gold transition-colors"
          >
            Inscribirse
          </Link>
          <Link
            href="/admin"
            className="text-xs md:text-sm text-desert dark:text-desert-light hover:text-gold transition-colors"
          >
            Admin
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
