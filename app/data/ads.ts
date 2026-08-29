export type AdPosition = 'top' | 'middle' | 'bottom'

export interface Ad {
  id: string
  campaignId?: string
  advertiser: string
  title: string
  description?: string
  image: string
  targetUrl: string
  position: AdPosition
  label?: string
  url?: string
}

export const fallbackAds: Record<AdPosition, Ad> = {
  top: {
    id: 'fallback-top',
    advertiser: 'Distribuidora Norte',
    title: 'Ofertas para o seu fim de semana.',
    description: 'Promoções selecionadas para facilitar compras rápidas e práticas.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    targetUrl: '#',
    url: '#',
    label: 'Publicidade',
    position: 'top'
  },
  middle: {
    id: 'fallback-middle',
    advertiser: 'Loja Esportiva Norte',
    title: 'Roupas e acessórios para seu treino.',
    description: 'Itens funcionais e confortáveis para o dia a dia de quem se movimenta.',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1200&q=80',
    targetUrl: '#',
    url: '#',
    label: 'Publicidade',
    position: 'middle'
  },
  bottom: {
    id: 'fallback-bottom',
    advertiser: 'Lanchonete Local',
    title: 'Combos e refeições para todos os dias.',
    description: 'Opções práticas para recarregar energia antes e depois do treino.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80',
    targetUrl: '#',
    url: '#',
    label: 'Publicidade',
    position: 'bottom'
  }
}

export const ads: Record<AdPosition, Ad> = fallbackAds

// Contrato futuro da resposta pública do multix-admin:
// {
//   "siteId": "personal-001",
//   "ads": {
//     "top": [],
//     "middle": [],
//     "bottom": []
//   }
// }
// Cada anúncio deve conter somente dados públicos necessários para renderização.
