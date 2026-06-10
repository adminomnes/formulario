'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { ESTADOS, SITE_NAME } from '@/lib/constants'
import { formatDate } from '@/lib/utils'
import type { Postulante, EstadoPostulante } from '@/lib/types'

export default function AdminDashboard() {
  const [postulantes, setPostulantes] = useState<Postulante[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [ciudad, setCiudad] = useState('')
  const [selected, setSelected] = useState<Postulante | null>(null)
  const router = useRouter()

  const fetchPostulantes = useCallback(async () => {
    try {
      const params = new URLSearchParams()
      if (search) params.set('search', search)
      if (ciudad) params.set('ciudad', ciudad)

      const res = await fetch(`/api/admin/postulantes?${params}`)
      if (res.status === 401) {
        router.push('/admin')
        return
      }
      if (!res.ok) throw new Error('Error al cargar')
      const data = await res.json()
      setPostulantes(data)
    } catch (err) {
      toast.error('Error al cargar postulantes')
    } finally {
      setLoading(false)
    }
  }, [search, ciudad, router])

  useEffect(() => {
    fetchPostulantes()
  }, [fetchPostulantes])

  const handleStatusChange = async (id: string, estado: EstadoPostulante) => {
    try {
      const res = await fetch('/api/admin/postulantes', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, estado }),
      })

      if (!res.ok) throw new Error()
      toast.success('Estado actualizado')
      fetchPostulantes()
    } catch {
      toast.error('Error al actualizar estado')
    }
  }

  const handleLogout = async () => {
    document.cookie = 'admin_token=; path=/; max-age=0'
    router.push('/admin')
  }

  const downloadExcel = () => {
    const params = new URLSearchParams({ format: 'excel' })
    if (search) params.set('search', search)
    if (ciudad) params.set('ciudad', ciudad)
    window.open(`/api/admin/postulantes?${params}`, '_blank')
  }

  const estados = postulantes.reduce(
    (acc, p) => {
      acc[p.estado] = (acc[p.estado] || 0) + 1
      return acc
    },
    {} as Record<string, number>
  )

  if (selected) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setSelected(null)}
            className="mb-6 text-desert dark:text-desert-light hover:text-gold transition-colors flex items-center gap-2"
          >
            ← Volver al listado
          </button>

          <div className="bg-desert-light/20 dark:bg-dark-secondary/30 rounded-2xl p-6 md:p-8 border border-gold/20">
            <div className="flex flex-col md:flex-row gap-6 mb-6">
              {selected.foto_rostro && (
                <div className="flex-shrink-0">
                  <img
                    src={selected.foto_rostro}
                    alt="Foto rostro"
                    className="w-32 h-40 md:w-40 md:h-52 object-cover rounded-xl"
                  />
                </div>
              )}
              {selected.foto_cuerpo_completo && (
                <div className="flex-shrink-0">
                  <img
                    src={selected.foto_cuerpo_completo}
                    alt="Foto cuerpo completo"
                    className="w-32 h-40 md:w-40 md:h-52 object-cover rounded-xl"
                  />
                </div>
              )}
              <div>
                <h2 className="text-2xl font-bold mb-1">{selected.nombre_social}</h2>
                <p className="text-gold font-mono text-sm mb-2">{selected.numero_inscripcion}</p>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    selected.estado === 'recibida'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                      : selected.estado === 'en_revision'
                      ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                      : selected.estado === 'seleccionada'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                      : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                  }`}
                >
                  {ESTADOS.find((e) => e.value === selected.estado)?.label}
                </span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div><span className="text-desert dark:text-desert-light">Nombre Legal:</span> {selected.nombre_legal || '—'}</div>
              <div><span className="text-desert dark:text-desert-light">RUT:</span> {selected.rut || '—'}</div>
              <div><span className="text-desert dark:text-desert-light">Edad:</span> {selected.edad || '—'}</div>
              <div><span className="text-desert dark:text-desert-light">Ciudad:</span> {selected.ciudad || '—'}</div>
              <div><span className="text-desert dark:text-desert-light">Teléfono:</span> {selected.telefono || '—'}</div>
              <div><span className="text-desert dark:text-desert-light">Email:</span> {selected.email}</div>
              <div><span className="text-desert dark:text-desert-light">Instagram:</span> {selected.instagram || '—'}</div>
              <div><span className="text-desert dark:text-desert-light">Facebook:</span> {selected.facebook || '—'}</div>
              <div><span className="text-desert dark:text-desert-light">TikTok:</span> {selected.tiktok || '—'}</div>
              <div><span className="text-desert dark:text-desert-light">Ocupación:</span> {selected.ocupacion || '—'}</div>
              <div><span className="text-desert dark:text-desert-light">Estudios:</span> {selected.estudios || '—'}</div>
              <div><span className="text-desert dark:text-desert-light">Fecha Postulación:</span> {formatDate(selected.fecha_postulacion)}</div>
              <div className="md:col-span-2">
                <span className="text-desert dark:text-desert-light">Biografía:</span>
                <p className="mt-1">{selected.biografia || '—'}</p>
              </div>
              <div className="md:col-span-2">
                <span className="text-desert dark:text-desert-light">Motivación:</span>
                <p className="mt-1">{selected.motivacion || '—'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold via-purple to-pink flex items-center justify-center text-white font-bold text-xs">
              MTT
            </div>
            <h1 className="font-bold text-sm hidden sm:block">Panel Admin</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={downloadExcel}
              className="px-4 py-2 rounded-full bg-green-600 text-white text-xs font-semibold hover:bg-green-700 transition-colors"
            >
              Exportar Excel
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-full border border-red-400 text-red-400 text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {ESTADOS.map(({ value, label }) => (
            <div
              key={value}
              className="p-3 md:p-4 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/10 text-center"
            >
              <div className="text-2xl md:text-3xl font-bold text-gold">{estados[value] || 0}</div>
              <div className="text-xs text-desert dark:text-desert-light mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="Buscar por nombre, email o N° inscripción..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
          />
          <input
            type="text"
            placeholder="Filtrar por ciudad..."
            value={ciudad}
            onChange={(e) => setCiudad(e.target.value)}
            className="w-full md:w-48 px-4 py-2.5 rounded-xl bg-desert-light/20 dark:bg-dark-secondary/30 border border-gold/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm"
          />
        </div>

        {/* Table */}
        {loading ? (
          <div className="text-center py-20 text-desert dark:text-desert-light">Cargando...</div>
        ) : postulantes.length === 0 ? (
          <div className="text-center py-20 text-desert dark:text-desert-light">
            No se encontraron postulantes.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gold/10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-desert-light/20 dark:bg-dark-secondary/30">
                  <th className="text-left p-3 font-semibold text-desert dark:text-desert-light">N°</th>
                  <th className="text-left p-3 font-semibold text-desert dark:text-desert-light">Nombre Social</th>
                  <th className="text-left p-3 font-semibold text-desert dark:text-desert-light hidden md:table-cell">Email</th>
                  <th className="text-left p-3 font-semibold text-desert dark:text-desert-light hidden md:table-cell">Ciudad</th>
                  <th className="text-left p-3 font-semibold text-desert dark:text-desert-light hidden sm:table-cell">Fotos</th>
                  <th className="text-left p-3 font-semibold text-desert dark:text-desert-light">Estado</th>
                  <th className="text-left p-3 font-semibold text-desert dark:text-desert-light">Acción</th>
                </tr>
              </thead>
              <tbody>
                {postulantes.map((p) => (
                  <tr key={p.id} className="border-t border-gold/5 hover:bg-desert-light/10 dark:hover:bg-dark-secondary/20 transition-colors">
                    <td className="p-3 font-mono text-xs">{p.numero_inscripcion}</td>
                    <td className="p-3 font-medium">{p.nombre_social}</td>
                    <td className="p-3 text-desert dark:text-desert-light hidden md:table-cell text-xs">{p.email}</td>
                    <td className="p-3 text-desert dark:text-desert-light hidden md:table-cell">{p.ciudad || '—'}</td>
                    <td className="p-3 hidden sm:table-cell">
                      <div className="flex gap-1">
                        {p.foto_rostro && (
                          <img src={p.foto_rostro} alt="" className="w-8 h-8 md:w-10 md:h-10 rounded object-cover" />
                        )}
                        {p.foto_cuerpo_completo && (
                          <img src={p.foto_cuerpo_completo} alt="" className="w-8 h-8 md:w-10 md:h-10 rounded object-cover" />
                        )}
                      </div>
                    </td>
                    <td className="p-3">
                      <select
                        value={p.estado}
                        onChange={(e) => handleStatusChange(p.id, e.target.value as EstadoPostulante)}
                        className={`text-xs px-2 py-1 rounded-full border outline-none cursor-pointer ${
                          p.estado === 'recibida'
                            ? 'border-blue-300 bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-700'
                            : p.estado === 'en_revision'
                            ? 'border-yellow-300 bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-700'
                            : p.estado === 'seleccionada'
                            ? 'border-green-300 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300 dark:border-green-700'
                            : 'border-red-300 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300 dark:border-red-700'
                        }`}
                      >
                        {ESTADOS.map((e) => (
                          <option key={e.value} value={e.value}>{e.label}</option>
                        ))}
                      </select>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => setSelected(p)}
                        className="text-xs text-gold hover:text-gold-dark transition-colors"
                      >
                        Ver
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}
