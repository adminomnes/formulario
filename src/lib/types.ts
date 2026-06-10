export interface Postulante {
  id: string
  numero_inscripcion: string
  nombre_social: string
  nombre_legal: string | null
  rut: string | null
  fecha_nacimiento: string | null
  edad: number | null
  direccion: string | null
  ciudad: string | null
  telefono: string | null
  email: string
  instagram: string | null
  facebook: string | null
  tiktok: string | null
  ocupacion: string | null
  estudios: string | null
  biografia: string | null
  motivacion: string | null
  foto_rostro: string | null
  foto_cuerpo_completo: string | null
  estado: EstadoPostulante
  fecha_postulacion: string
}

export type EstadoPostulante = 'recibida' | 'en_revision' | 'seleccionada' | 'no_seleccionada'

export interface FormData {
  nombre_social: string
  nombre_legal: string
  rut: string
  fecha_nacimiento: string
  direccion: string
  ciudad: string
  telefono: string
  email: string
  instagram: string
  facebook: string
  tiktok: string
  ocupacion: string
  estudios: string
  biografia: string
  motivacion: string
  foto_rostro: File | null
  foto_cuerpo_completo: File | null
  declaracion: boolean
}

export interface AdminSession {
  token: string
  expires: number
}
