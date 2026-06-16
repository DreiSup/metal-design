export const WHATSAPP_NUM = '34664156239'
export const TEL_DISPLAY = '664 15 62 39'
export const TEL_HREF = 'tel:+34664156239'
export const ZONA = 'Benimodo · Provincia de Valencia'

export function waUrl(text: string) {
  return `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(text)}`
}

export const WA_GENERIC = waUrl('Hola, me gustaría información sobre mi proyecto de carpintería metálica.')
export const WA_FINAL = waUrl('Hola, quiero empezar mi proyecto en metal a medida. ¿Cómo lo vemos?')
export function waProduct(product: string) {
  return waUrl(`Hola, me gustaría información sobre ${product} a medida. ¿Podéis ayudarme?`)
}

export const SERVICES = [
  { id: 'puertas', title: 'Puertas', desc: 'Entrada, garaje, correderas y peatonales.', wa: waProduct('una puerta'), icon: 'door' },
  { id: 'cerramientos', title: 'Cerramientos', desc: 'Vallados, rejas y cierres para todo tipo de parcela.', wa: waProduct('un cerramiento'), icon: 'fence' },
  { id: 'barandillas', title: 'Barandillas', desc: 'Escaleras, balcones y terrazas con seguridad y estilo.', wa: waProduct('una barandilla'), icon: 'railing' },
  { id: 'pergolas', title: 'Pérgolas', desc: 'Sombra y carácter para jardines, patios y terrazas.', wa: waProduct('una pérgola'), icon: 'pergola' },
  { id: 'escaleras', title: 'Escaleras', desc: 'Interiores y exteriores, rectas o de caracol.', wa: waProduct('una escalera'), icon: 'stairs' },
  { id: 'mobiliario', title: 'Mobiliario', desc: 'Mesas, estanterías y piezas metálicas con diseño propio.', wa: waProduct('mobiliario metálico'), icon: 'furniture' },
  { id: 'estructuras', title: 'Estructuras decorativas', desc: 'Elementos a medida para destacar cualquier espacio.', wa: waProduct('una estructura decorativa'), icon: 'structure' },
]

export const PROJECTS = [
  { title: 'Puerta de entrada en acero', type: 'Vivienda particular', slug: 'puerta-acero' },
  { title: 'Barandilla de escalera interior', type: 'Reforma', slug: 'barandilla-escalera' },
  { title: 'Pérgola para terraza', type: 'Exterior', slug: 'pergola-terraza' },
]
