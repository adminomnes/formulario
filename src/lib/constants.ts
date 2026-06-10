export const SITE_NAME = 'Miss Trans Taltal 2026'
export const SITE_DESCRIPTION = 'Certamen de belleza y talento para mujeres trans de la región de Antofagasta. Un evento inclusivo que celebra la diversidad, la belleza y el talento en el corazón del Desierto de Atamaca.'
export const SITE_URL = 'https://misstrans-taltal.cl'

export const FINAL_DATE = new Date('2026-06-27T21:00:00-03:00')

export const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin'
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'MissTrans2026!'

export const SPONSORS = [
  { name: 'Municipalidad de Taltal', logo: '/sponsors/municipalidad.svg' },
  { name: 'Gobierno Regional', logo: '/sponsors/gore.svg' },
  { name: 'SernamEG', logo: '/sponsors/sernameg.svg' },
]

export const ESTADOS = [
  { value: 'recibida', label: 'Recibida' },
  { value: 'en_revision', label: 'En Revisión' },
  { value: 'seleccionada', label: 'Seleccionada' },
  { value: 'no_seleccionada', label: 'No Seleccionada' },
] as const
