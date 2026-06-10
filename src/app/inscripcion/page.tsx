'use client'

import { useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { inscriptionSchema, validateFile, calculateAge, type InscriptionFormValues } from '@/lib/validation'

interface PhotoPreview {
  rostro: string | null
  cuerpo: string | null
}

export default function InscripcionPage() {
  const [step, setStep] = useState(1)
  const [previews, setPreviews] = useState<PhotoPreview>({ rostro: null, cuerpo: null })
  const [files, setFiles] = useState<{ rostro: File | null; cuerpo: File | null }>({ rostro: null, cuerpo: null })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState<{ numero: string } | null>(null)
  const rostroRef = useRef<HTMLInputElement>(null)
  const cuerpoRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<InscriptionFormValues>({
    resolver: zodResolver(inscriptionSchema),
    defaultValues: {
      nombre_social: '',
      nombre_legal: '',
      rut: '',
      fecha_nacimiento: '',
      direccion: '',
      ciudad: '',
      telefono: '',
      email: '',
      instagram: '',
      facebook: '',
      tiktok: '',
      ocupacion: '',
      estudios: '',
      biografia: '',
      motivacion: '',
      declaracion: false,
    },
  })

  const fechaNacimiento = watch('fecha_nacimiento')
  const edad = fechaNacimiento ? calculateAge(fechaNacimiento) : null
  const biografia = watch('biografia') || ''
  const motivacion = watch('motivacion') || ''

  const handleFileChange = (type: 'rostro' | 'cuerpo', file: File | null) => {
    if (!file) return
    const error = validateFile(file)
    if (error) {
      toast.error(error)
      return
    }
    setFiles((prev) => ({ ...prev, [type]: file }))
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreviews((prev) => ({ ...prev, [type]: e.target?.result as string }))
    }
    reader.readAsDataURL(file)
  }

  const removePhoto = (type: 'rostro' | 'cuerpo') => {
    setFiles((prev) => ({ ...prev, [type]: null }))
    setPreviews((prev) => ({ ...prev, [type]: null }))
  }

  const onSubmit = async (data: InscriptionFormValues) => {
    if (!files.rostro || !files.cuerpo) {
      toast.error('Debes subir ambas fotografías')
      return
    }

    setSubmitting(true)

    try {
      const formData = new FormData()
      Object.entries(data).forEach(([key, value]) => {
        if (key !== 'declaracion' && value) {
          formData.append(key, String(value))
        }
      })
      formData.append('edad', String(edad))
      formData.append('foto_rostro', files.rostro)
      formData.append('foto_cuerpo_completo', files.cuerpo)

      const res = await fetch('/api/register', {
        method: 'POST',
        body: formData,
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Error al enviar inscripción')
      }

      const result = await res.json()
      setSuccess({ numero: result.numero_inscripcion })
      toast.success('¡Inscripción exitosa!')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al enviar inscripción')
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <>
        <Header />
        <main className="flex-1 flex items-center justify-center py-20 px-4">
          <div className="max-w-lg w-full text-center animate-fade-in">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-gold to-purple flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">¡Inscripción Exitosa!</h1>
            <p className="text-desert dark:text-desert-light mb-6">
              Tu postulación ha sido recibida correctamente.
            </p>
            <div className="bg-desert-light/20 dark:bg-dark-secondary/30 rounded-xl p-6 mb-6 border border-gold/20">
              <p className="text-sm text-desert dark:text-desert-light mb-1">Número de Inscripción</p>
              <p className="text-2xl font-bold text-gold font-mono">{success.numero}</p>
            </div>
            <p className="text-xs md:text-sm text-desert dark:text-desert-light mb-6">
              Te enviaremos un correo electrónico con la confirmación y los próximos pasos.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-gold to-gold-dark text-white font-semibold text-sm hover:from-gold-dark hover:to-gold transition-all"
              >
                Volver al Inicio
              </Link>
              <a
                href="/docs/bases.pdf"
                target="_blank"
                className="px-6 py-3 rounded-full border border-gold/40 text-gold font-semibold text-sm hover:bg-gold/10 transition-all"
              >
                Descargar Bases
              </a>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="flex-1 py-12 md:py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 md:mb-12 animate-fade-in">
            <h1 className="text-3xl md:text-5xl font-bold font-[var(--font-playfair)] mb-3">
              Formulario de Inscripción
            </h1>
            <p className="text-desert dark:text-desert-light">
              Completa todos los campos requeridos para participar en Miss Trans Taltal 2026.
            </p>
          </div>

          {/* Steps indicator */}
          <div className="flex gap-2 mb-8 md:mb-10 justify-center">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-xs md:text-sm font-bold transition-all ${
                    step === s
                      ? 'bg-gold text-white shadow-lg shadow-gold/30'
                      : step > s
                      ? 'bg-green-500 text-white'
                      : 'bg-desert-light/30 dark:bg-dark-secondary/50 text-desert dark:text-desert-light'
                  }`}
                >
                  {step > s ? '✓' : s}
                </div>
                {s < 4 && (
                  <div
                    className={`hidden sm:block w-8 md:w-12 h-0.5 ${
                      step > s ? 'bg-green-500' : 'bg-desert-light/30 dark:bg-dark-secondary/50'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Step 1: Datos Personales */}
            {step === 1 && (
              <div className="animate-fade-in space-y-5">
                <h2 className="text-xl md:text-2xl font-bold text-gold mb-4">Datos Personales</h2>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Nombre Social Completo <span className="text-pink">*</span>
                  </label>
                  <input
                    {...register('nombre_social')}
                    className="w-full px-4 py-3 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
                    placeholder="Tu nombre social"
                  />
                  {errors.nombre_social && (
                    <p className="text-pink text-xs mt-1">{errors.nombre_social.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Nombre Legal</label>
                  <input
                    {...register('nombre_legal')}
                    className="w-full px-4 py-3 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
                    placeholder="Opcional"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">RUT</label>
                    <input
                      {...register('rut')}
                      className="w-full px-4 py-3 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
                      placeholder="12.345.678-9"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Fecha de Nacimiento</label>
                    <input
                      type="date"
                      {...register('fecha_nacimiento')}
                      onChange={(e) => {
                        setValue('fecha_nacimiento', e.target.value)
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
                    />
                  </div>
                </div>

                {edad !== null && (
                  <p className="text-sm text-desert dark:text-desert-light">
                    Edad: <span className="font-semibold text-gold">{edad} años</span>
                  </p>
                )}

                <div>
                  <label className="block text-sm font-medium mb-1">Dirección</label>
                  <input
                    {...register('direccion')}
                    className="w-full px-4 py-3 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
                    placeholder="Tu dirección"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Ciudad</label>
                    <input
                      {...register('ciudad')}
                      className="w-full px-4 py-3 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
                      placeholder="Ciudad"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Teléfono</label>
                    <input
                      {...register('telefono')}
                      className="w-full px-4 py-3 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
                      placeholder="+56 9 XXXX XXXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Correo Electrónico <span className="text-pink">*</span>
                  </label>
                  <input
                    type="email"
                    {...register('email')}
                    className="w-full px-4 py-3 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
                    placeholder="tu@correo.cl"
                  />
                  {errors.email && (
                    <p className="text-pink text-xs mt-1">{errors.email.message}</p>
                  )}
                </div>
              </div>
            )}

            {/* Step 2: Redes Sociales */}
            {step === 2 && (
              <div className="animate-fade-in space-y-5">
                <h2 className="text-xl md:text-2xl font-bold text-gold mb-4">Redes Sociales</h2>

                {[
                  { name: 'instagram', label: 'Instagram', placeholder: '@tu_usuario' },
                  { name: 'facebook', label: 'Facebook', placeholder: 'facebook.com/tu_perfil' },
                  { name: 'tiktok', label: 'TikTok', placeholder: '@tu_usuario' },
                ].map(({ name, label, placeholder }) => (
                  <div key={name}>
                    <label className="block text-sm font-medium mb-1">{label}</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center text-desert dark:text-desert-light text-sm">
                        @
                      </div>
                      <input
                        {...register(name as keyof InscriptionFormValues)}
                        className="w-full pl-8 pr-4 py-3 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
                        placeholder={placeholder}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Step 3: Información Personal + Fotos */}
            {step === 3 && (
              <div className="animate-fade-in space-y-5">
                <h2 className="text-xl md:text-2xl font-bold text-gold mb-4">Información Personal</h2>

                <div>
                  <label className="block text-sm font-medium mb-1">Ocupación</label>
                  <input
                    {...register('ocupacion')}
                    className="w-full px-4 py-3 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
                    placeholder="Tu ocupación actual"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Estudios</label>
                  <input
                    {...register('estudios')}
                    className="w-full px-4 py-3 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
                    placeholder="Nivel de estudios"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Biografía Personal
                    <span className="text-desert dark:text-desert-light font-normal">
                      {' '}({biografia.length}/500 caracteres)
                    </span>
                  </label>
                  <textarea
                    {...register('biografia')}
                    rows={4}
                    maxLength={500}
                    className="w-full px-4 py-3 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm resize-none"
                    placeholder="Cuéntanos sobre ti..."
                  />
                  {errors.biografia && (
                    <p className="text-pink text-xs mt-1">{errors.biografia.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Motivación para Participar
                    <span className="text-desert dark:text-desert-light font-normal">
                      {' '}({motivacion.length}/1000 caracteres)
                    </span>
                  </label>
                  <textarea
                    {...register('motivacion')}
                    rows={5}
                    maxLength={1000}
                    className="w-full px-4 py-3 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm resize-none"
                    placeholder="¿Por qué quieres participar en Miss Trans Taltal 2026?"
                  />
                  {errors.motivacion && (
                    <p className="text-pink text-xs mt-1">{errors.motivacion.message}</p>
                  )}
                </div>

                <div className="border-t border-gold/20 pt-6">
                  <h3 className="text-lg font-bold text-gold mb-4">Fotografías</h3>
                  <p className="text-xs text-desert dark:text-desert-light mb-4">
                    Formatos: JPG, PNG, WEBP. Tamaño máximo: 5 MB por archivo.
                  </p>

                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Foto rostro */}
                    <div>
                      <label className="block text-sm font-medium mb-2">Foto de Rostro <span className="text-pink">*</span></label>
                      <div
                        onClick={() => rostroRef.current?.click()}
                        className="relative aspect-[3/4] rounded-xl border-2 border-dashed border-gold/30 hover:border-gold/60 transition-all cursor-pointer flex items-center justify-center overflow-hidden bg-desert-light/10 dark:bg-dark-secondary/20"
                      >
                        {previews.rostro ? (
                          <>
                            <img src={previews.rostro} alt="Preview rostro" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); removePhoto('rostro') }}
                              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500/80 text-white flex items-center justify-center text-sm hover:bg-red-600 transition-colors"
                            >
                              ✕
                            </button>
                          </>
                        ) : (
                          <div className="text-center p-4">
                            <svg className="w-10 h-10 mx-auto mb-2 text-desert dark:text-desert-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <p className="text-xs text-desert dark:text-desert-light">Haz clic para subir</p>
                          </div>
                        )}
                      </div>
                      <input
                        ref={rostroRef}
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp"
                        className="hidden"
                        onChange={(e) => handleFileChange('rostro', e.target.files?.[0] || null)}
                      />
                    </div>

                    {/* Foto cuerpo completo */}
                    <div>
                      <label className="block text-sm font-medium mb-2">Foto Cuerpo Completo <span className="text-pink">*</span></label>
                      <div
                        onClick={() => cuerpoRef.current?.click()}
                        className="relative aspect-[3/4] rounded-xl border-2 border-dashed border-gold/30 hover:border-gold/60 transition-all cursor-pointer flex items-center justify-center overflow-hidden bg-desert-light/10 dark:bg-dark-secondary/20"
                      >
                        {previews.cuerpo ? (
                          <>
                            <img src={previews.cuerpo} alt="Preview cuerpo" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); removePhoto('cuerpo') }}
                              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500/80 text-white flex items-center justify-center text-sm hover:bg-red-600 transition-colors"
                            >
                              ✕
                            </button>
                          </>
                        ) : (
                          <div className="text-center p-4">
                            <svg className="w-10 h-10 mx-auto mb-2 text-desert dark:text-desert-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <p className="text-xs text-desert dark:text-desert-light">Haz clic para subir</p>
                          </div>
                        )}
                      </div>
                      <input
                        ref={cuerpoRef}
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp"
                        className="hidden"
                        onChange={(e) => handleFileChange('cuerpo', e.target.files?.[0] || null)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Declaración y descargas */}
            {step === 4 && (
              <div className="animate-fade-in space-y-6">
                <h2 className="text-xl md:text-2xl font-bold text-gold mb-4">Finalizar Inscripción</h2>

                {/* Download cards */}
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <a
                    href="/docs/bases.pdf"
                    target="_blank"
                    className="p-5 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 hover:border-gold/40 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gold/20 flex items-center justify-center text-gold group-hover:bg-gold/30 transition-all">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm md:text-base">Bases Oficiales</h3>
                        <p className="text-xs text-desert dark:text-desert-light">Descargar PDF</p>
                      </div>
                      <span className="text-gold group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </a>

                  <a
                    href="/docs/cronograma.pdf"
                    target="_blank"
                    className="p-5 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 hover:border-gold/40 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-purple/20 flex items-center justify-center text-purple group-hover:bg-purple/30 transition-all">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm md:text-base">Cronograma Oficial</h3>
                        <p className="text-xs text-desert dark:text-desert-light">Descargar PDF</p>
                      </div>
                      <span className="text-purple group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </a>
                </div>

                {/* Declaration */}
                <div className="p-5 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register('declaracion')}
                      className="mt-1 w-4 h-4 rounded border-gold/40 text-gold focus:ring-gold"
                    />
                    <span className="text-sm leading-relaxed">
                      Declaro que la información proporcionada es verdadera y acepto las bases del certamen.{' '}
                      <span className="text-pink">*</span>
                    </span>
                  </label>
                  {errors.declaracion && (
                    <p className="text-pink text-xs mt-2 ml-7">{errors.declaracion.message}</p>
                  )}
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex justify-between pt-4 border-t border-gold/10">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 rounded-full border border-gold/40 text-gold font-semibold text-sm hover:bg-gold/10 transition-all"
                >
                  Anterior
                </button>
              ) : (
                <div />
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-gold to-gold-dark text-white font-semibold text-sm hover:from-gold-dark hover:to-gold transition-all shadow-lg shadow-gold/25"
                >
                  Siguiente
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-8 py-3 rounded-full bg-gradient-to-r from-purple to-pink text-white font-semibold text-sm hover:from-pink hover:to-purple transition-all shadow-lg shadow-purple/25 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Enviando...' : 'Enviar Inscripción'}
                </button>
              )}
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}
