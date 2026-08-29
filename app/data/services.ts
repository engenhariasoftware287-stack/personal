export type ServiceItem = {
  id: string
  name: string
  description: string
  image?: string
  price: number | null
  icon: string
  href: string
}

export const services: ServiceItem[] = [
  {
    id: 'musculacao',
    name: 'Musculação',
    description: 'Estrutura, força e evolução com treinos inteligentes e foco em desempenho.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
    price: null,
    icon: 'fitness_center',
    href: '#contact'
  },
  {
    id: 'personal',
    name: 'Personal',
    description: 'Acompanhamento individual para ajustar técnica, intensidade e rotina.',
    price: null,
    icon: 'person',
    href: '#contact'
  },
  {
    id: 'avaliacao',
    name: 'Avaliação',
    description: 'Diagnóstico inicial para entender objetivos, limites e melhor caminho de treino.',
    price: null,
    icon: 'assessment',
    href: '#contact'
  },
  {
    id: 'funcional',
    name: 'Treino Funcional',
    description: 'Movimentos com propósito para melhorar mobilidade, potência e condicionamento.',
    price: null,
    icon: 'directions_run',
    href: '#contact'
  }
]
