export const ORDER_STATUS_LABELS: Record<string, string> = {
  PENDING: 'Aguardando Pagamento',
  PAYMENT_CONFIRMED: 'Pagamento Confirmado',
  IN_PRODUCTION: 'Em Produção',
  SHIPPED: 'Enviado',
  DELIVERED: 'Entregue',
  CANCELLED: 'Cancelado',
  REFUNDED: 'Reembolsado',
}

export const ORDER_STATUS_COLORS: Record<string, string> = {
  PENDING: '#F59E0B',
  PAYMENT_CONFIRMED: '#3B82F6',
  IN_PRODUCTION: '#8B5CF6',
  SHIPPED: '#00D9FF',
  DELIVERED: '#10B981',
  CANCELLED: '#EF4444',
  REFUNDED: '#6B7280',
}

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  PIX: 'PIX',
  CREDIT_CARD: 'Cartão de Crédito',
  BOLETO: 'Boleto Bancário',
}

export const USER_TAG_LABELS: Record<string, string> = {
  VIP: 'VIP',
  RECURRENT: 'Recorrente',
  INACTIVE: 'Inativo',
  NEW: 'Novo',
}

export const SORT_LABELS: Record<string, string> = {
  price_asc: 'Menor Preço',
  price_desc: 'Maior Preço',
  name_asc: 'Nome A-Z',
  newest: 'Mais Recentes',
  rating: 'Melhor Avaliados',
}

export const BRAND = {
  name: 'PixelArena',
  tagline: 'Fliperamas Artesanais Bartop',
  phone: '+55 41 99999-0001',
  email: 'contato@pixelarena.com.br',
  whatsapp: '5541999990001',
  address: 'Rua das Artes Digitais, 42 — CIC, Curitiba/PR',
  instagram: '@pixelarena',
  founder: 'Gabriel Motta',
  founded: 2018,
} as const
