'use client'

import { SPONSORS } from '@/lib/constants'

export function SponsorBanner() {
  return (
    <section className="py-8 md:py-12 border-y border-gold/20">
      <div className="max-w-6xl mx-auto px-4">
        <h3 className="text-center text-sm uppercase tracking-[0.2em] text-desert dark:text-desert-light mb-6 md:mb-8">
          Patrocinadores
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {SPONSORS.map((s) => (
            <div
              key={s.name}
              className="w-24 h-12 md:w-32 md:h-16 bg-desert-light/20 dark:bg-dark-secondary/50 rounded-lg flex items-center justify-center text-xs text-center text-desert dark:text-desert-light font-medium px-2"
            >
              {s.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
