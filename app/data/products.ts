export type ProductItem = {
  id: string
  name: string
  category: string
  description: string
  price: number | null
  unit?: string
  image: string
  featured?: boolean
}

export const productCategories = ['Todos', 'Planos', 'Suplementos', 'Acessórios', 'Serviços'] as const

export const products: ProductItem[] = [
  {
    id: 'plan-1',
    name: 'Plano Personalizado',
    category: 'planos',
    description: 'Acompanhamento focado em rotina, execução e evolução contínua.',
    price: null,
    unit: 'Consultar preço',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
    featured: true
  },
  {
    id: 'supp-1',
    name: 'Whey Protein Premium',
    category: 'suplementos',
    description: 'Suplemento para alto rendimento e recuperação após os treinos.',
    price: 189,
    unit: 'saco',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'acc-1',
    name: 'Kit de Resistência',
    category: 'acessórios',
    description: 'Ferramentas práticas para treino em casa ou complementar ao programa.',
    price: 89,
    unit: 'kit',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'service-1',
    name: 'Avaliação Inicial',
    category: 'serviços',
    description: 'Diagnóstico para ajustar expectativa, execução e metas.',
    price: null,
    unit: 'Consultar preço',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'plan-2',
    name: 'Plano de Reabilitação',
    category: 'planos',
    description: 'Direcionamento para mobilidade, postura e fortalecimento funcional.',
    price: null,
    unit: 'Consultar preço',
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'supp-2',
    name: 'Pré-Treino',
    category: 'suplementos',
    description: 'Energia e foco para intensidade em cada sessão.',
    price: 109,
    unit: 'unidade',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80'
  }
]
