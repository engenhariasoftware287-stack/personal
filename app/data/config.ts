export const WHATSAPP_NUMBER = ''

export const successStoriesEnabled = false

// Este ID será substituído pelo ID definitivo cadastrado no multix-admin
export const siteConfig = {
  siteId: 'personal-001',
  siteType: 'fitness',
  adsApiUrl: ''
} as const

export const businessInfo = {
  name: 'A definir',
  address: 'A definir',
  neighborhood: 'A definir',
  whatsapp: 'A definir',
  phoneDisplay: 'A definir',
  hours: 'A definir',
  mapsUrl: '#'
} as const

export function buildWhatsAppUrl(message: string, productName?: string): string {
  const safeMessage = productName ? message.replace('{produto}', productName) : message

  if (!WHATSAPP_NUMBER) {
    return '#contact'
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(safeMessage)}`
}
