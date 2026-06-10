import { z } from 'zod'

const MAX_FILE_SIZE = 5 * 1024 * 1024
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export const inscriptionSchema = z.object({
  nombre_social: z.string().min(3, 'Debe tener al menos 3 caracteres').max(200, 'Máximo 200 caracteres'),
  nombre_legal: z.string().max(200, 'Máximo 200 caracteres').optional().or(z.literal('')),
  rut: z.string().max(20).optional().or(z.literal('')),
  fecha_nacimiento: z.string().optional().or(z.literal('')),
  direccion: z.string().max(300).optional().or(z.literal('')),
  ciudad: z.string().max(100).optional().or(z.literal('')),
  telefono: z.string().max(20).optional().or(z.literal('')),
  email: z.string().email('Correo electrónico inválido'),
  instagram: z.string().max(100).optional().or(z.literal('')),
  facebook: z.string().max(100).optional().or(z.literal('')),
  tiktok: z.string().max(100).optional().or(z.literal('')),
  ocupacion: z.string().max(200).optional().or(z.literal('')),
  estudios: z.string().max(200).optional().or(z.literal('')),
  biografia: z.string().max(500, 'Máximo 500 caracteres').optional().or(z.literal('')),
  motivacion: z.string().max(1000, 'Máximo 1000 caracteres').optional().or(z.literal('')),
  declaracion: z.boolean().refine((val) => val === true, { message: 'Debes aceptar las bases del certamen' }),
})

export type InscriptionFormValues = z.infer<typeof inscriptionSchema>

export function validateFile(file: File): string | null {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return 'Formato no válido. Usa JPG, PNG o WEBP.'
  }
  if (file.size > MAX_FILE_SIZE) {
    return 'El archivo excede los 5 MB.'
  }
  return null
}

export function calculateAge(birthDate: string): number {
  const today = new Date()
  const birth = new Date(birthDate)
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  return age
}
