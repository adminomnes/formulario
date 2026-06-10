import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { CountdownTimer } from '@/components/CountdownTimer'
import { SponsorBanner } from '@/components/SponsorBanner'
import Link from 'next/link'
import { FINAL_DATE, SITE_NAME } from '@/lib/constants'

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple/20 via-pink/10 to-gold/20 dark:from-purple/30 dark:via-pink/20 dark:to-gold/10" />
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple/10 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink/5 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <div className="animate-fade-in stagger-1">
              <div className="inline-block mb-4 md:mb-6">
                <div className="w-16 h-16 md:w-24 md:h-24 mx-auto rounded-full bg-gradient-to-br from-gold via-purple to-pink flex items-center justify-center text-white font-bold text-sm md:text-xl shadow-2xl shadow-purple/30">
                  MTT
                </div>
              </div>
              <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold font-[var(--font-playfair)] mb-3 md:mb-4">
                <span className="bg-gradient-to-r from-gold via-purple to-pink bg-clip-text text-transparent">
                  Miss Trans
                </span>
                <br />
                <span className="text-foreground">Taltal 2026</span>
              </h1>
              <p className="text-base md:text-xl text-desert dark:text-desert-light max-w-2xl mx-auto mb-6 md:mb-8 leading-relaxed">
                Un certamen que celebra la belleza, el talento y la diversidad
                en el corazón del Desierto de Atacama.
              </p>
            </div>

            <div className="animate-fade-in stagger-3 mb-8 md:mb-12">
              <div className="text-xs md:text-sm uppercase tracking-[0.15em] text-desert dark:text-desert-light mb-3">
                Gran Final
              </div>
              <p className="text-sm text-desert/80 dark:text-desert-light/80 mb-4">
                {FINAL_DATE.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
              <CountdownTimer />
            </div>

            <div className="animate-fade-in stagger-5 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/inscripcion"
                className="inline-flex items-center justify-center px-8 py-3 md:px-10 md:py-4 rounded-full bg-gradient-to-r from-gold to-gold-dark text-white font-semibold text-sm md:text-base hover:from-gold-dark hover:to-gold transition-all duration-300 shadow-lg shadow-gold/25 hover:shadow-xl hover:shadow-gold/30 hover:-translate-y-0.5"
              >
                Inscribirme Ahora
              </Link>
              <a
                href="/docs/bases.pdf"
                target="_blank"
                className="inline-flex items-center justify-center px-8 py-3 md:px-10 md:py-4 rounded-full border border-gold/40 text-gold font-semibold text-sm md:text-base hover:bg-gold/10 transition-all duration-300"
              >
                Ver Bases
              </a>
            </div>
          </div>

          {/* Bottom gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </section>

        {/* Info section */}
        <section className="py-12 md:py-20">
          <div className="max-w-5xl mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  title: 'Inclusión',
                  desc: 'Un espacio seguro y celebratorio para mujeres trans de toda la región de Antofagasta.',
                  icon: '✦',
                },
                {
                  title: 'Talento',
                  desc: 'Demuestra tus habilidades artísticas, intelectuales y tu carisma ante un jurado de excelencia.',
                  icon: '◆',
                },
                {
                  title: 'Empoderamiento',
                  desc: 'Una plataforma para visibilizar y potenciar el liderazgo de la comunidad trans.',
                  icon: '✧',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group p-6 md:p-8 rounded-2xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/10 hover:border-gold/30 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="text-2xl md:text-3xl mb-3 text-gold">{item.icon}</div>
                  <h3 className="font-bold text-lg md:text-xl mb-2">{item.title}</h3>
                  <p className="text-sm md:text-base text-desert dark:text-desert-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SponsorBanner />

        {/* CTA Final */}
        <section className="py-12 md:py-20 text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-2xl md:text-4xl font-bold font-[var(--font-playfair)] mb-4">
              ¿Lista para brillar?
            </h2>
            <p className="text-desert dark:text-desert-light mb-6 md:mb-8 max-w-xl mx-auto">
              Las inscripciones están abiertas. No dejes pasar esta oportunidad única de representar a tu comunidad.
            </p>
            <Link
              href="/inscripcion"
              className="inline-flex items-center justify-center px-8 py-3 md:px-10 md:py-4 rounded-full bg-gradient-to-r from-purple to-pink text-white font-semibold text-sm md:text-base hover:from-pink hover:to-purple transition-all duration-300 shadow-lg shadow-purple/25 hover:shadow-xl hover:shadow-pink/30 hover:-translate-y-0.5"
            >
              Quiero Inscribirme
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
