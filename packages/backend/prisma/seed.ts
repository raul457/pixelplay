import { PrismaClient, UserRole, OrderStatus, PaymentMethod, PaymentStatus, CouponType } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const CATEGORIES = [
  {
    name: 'Bartop Clássico',
    slug: 'bartop-classico',
    description: 'Fliperamas compactos com design inspirado nos clássicos dos anos 80',
    imageUrl: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400',
  },
  {
    name: 'Cocktail Table',
    slug: 'cocktail-table',
    description: 'Mesas com tela embutida, perfeitas para bares e restaurantes',
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
  },
  {
    name: 'Pedestal Full Size',
    slug: 'pedestal-full-size',
    description: 'Fliperamas em tamanho real para uma experiência autêntica',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
  },
]

const PRODUCTS = [
  {
    name: 'PixelArena Mini — Edição Neon',
    slug: 'pixelarena-mini-neon',
    description:
      'O bartop mais compacto da nossa linha, com iluminação LED RGB totalmente personalizável. Feito em MDF 18mm com acabamento em laminado preto fosco e bordas em ciano neon. Tela IPS Full HD de 19" sem bordas, sistema RetroPie pré-configurado com mais de 10.000 jogos. Joystick Sanwa original importado do Japão, botões Seimitsu translúcidos que brilham junto com os LEDs. Perfeito para home office, quarto gamer ou como presente especial.',
    shortDescription: 'Bartop compacto com LED RGB e 10.000+ jogos clássicos',
    price: 2800,
    comparePrice: 3200,
    sku: 'PA-MINI-NEON-001',
    stock: 8,
    featured: true,
    categorySlug: 'bartop-classico',
    images: [
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    ],
  },
  {
    name: 'PixelArena Pro — Street Fighter Edition',
    slug: 'pixelarena-pro-street-fighter',
    description:
      'Homenagem ao melhor jogo de luta de todos os tempos. Arte lateral exclusiva desenhada pelo ilustrador curitibano Marcos Henrique, com Ryu e Ken em batalha épica. Tela 22" Full HD, dois conjuntos de controles para partidas multiplayer, sistema de som 2.1 com subwoofer embutido. Estrutura em MDF 25mm com reforços de alumínio. Cada unidade é numerada e vem com certificado de autenticidade assinado por Gabriel Motta.',
    shortDescription: 'Edição limitada com arte exclusiva do Street Fighter',
    price: 4200,
    comparePrice: 4800,
    sku: 'PA-PRO-SF-002',
    stock: 5,
    featured: true,
    categorySlug: 'bartop-classico',
    images: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800',
    ],
  },
  {
    name: 'ArcadeTable Zen — Cocktail 2P',
    slug: 'arcadetable-zen-cocktail-2p',
    description:
      'Mesa cocktail com tela embutida de 24", perfeita para dois jogadores sentados frente a frente. Design minimalista em carvalho com detalhes em cobre. Vidro temperado de 4mm protege a tela sem reflexo. Controles embutidos nas laterais com recuo de 45°. Base com rodízios e trava para facilitar posicionamento. Ideal para bares e restaurantes que querem oferecer entretenimento nostálgico aos clientes.',
    shortDescription: 'Mesa cocktail de 24" para dois jogadores, ideal para bares',
    price: 5500,
    comparePrice: null,
    sku: 'PA-TABLE-ZEN-003',
    stock: 3,
    featured: true,
    categorySlug: 'cocktail-table',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
    ],
  },
  {
    name: 'PixelArena Classic — Pac-Man Edition',
    slug: 'pixelarena-classic-pacman',
    description:
      'A mais icônica das máquinas. Design fiel ao gabinete original do Pac-Man de 1980, recriado com materiais modernos premium. Tela 19" com resolução nativa 4:3 para manter a proporção clássica. Botões e joystick originais Midway reconstituídos. Som estéreo com os efeitos sonoros originais restaurados em alta fidelidade. O presente perfeito para quem viveu a era dourada dos fliperamas.',
    shortDescription: 'Réplica fiel do gabinete clássico do Pac-Man com materiais premium',
    price: 3600,
    comparePrice: 4000,
    sku: 'PA-CLASS-PAC-004',
    stock: 6,
    featured: false,
    categorySlug: 'bartop-classico',
    images: [
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    ],
  },
  {
    name: 'PixelArena Ultra — Pedestal 4K',
    slug: 'pixelarena-ultra-pedestal-4k',
    description:
      'O topo de linha da PixelArena. Fliperama pedestal em tamanho real com tela 32" 4K HDR. Sistema baseado em Raspberry Pi 5 com GPU overclockeada para rodar emuladores de PS1 e N64 com perfeição. Gabinete em MDF naval 30mm com pintura automotiva laca preta piano. Iluminação LED inteligente que sincroniza com os jogos. Som Dolby 5.1 com 6 falantes. Controles Sanwa premium com microswitches japoneses de 0.5mm.',
    shortDescription: 'Pedestal full size com tela 4K e som Dolby 5.1',
    price: 8500,
    comparePrice: null,
    sku: 'PA-ULTRA-4K-005',
    stock: 2,
    featured: true,
    categorySlug: 'pedestal-full-size',
    images: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800',
    ],
  },
  {
    name: 'ArcadeTable Industrial — Bar Edition',
    slug: 'arcadetable-industrial-bar',
    description:
      'Desenvolvida especialmente para estabelecimentos comerciais. Estrutura em aço galvanizado e MDF naval resistente a umidade e variações de temperatura. Tela 27" com vidro antivandálico 6mm. Sistema de cobrança por ficha opcional (adaptador incluso). Certificado de conformidade elétrica NR-10. Manutenção facilitada com acesso pela traseira sem ferramentas. Garantia estendida de 2 anos para uso comercial.',
    shortDescription: 'Mesa cocktail para uso comercial com estrutura reforçada',
    price: 6800,
    comparePrice: null,
    sku: 'PA-TABLE-IND-006',
    stock: 4,
    featured: false,
    categorySlug: 'cocktail-table',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
    ],
  },
  {
    name: 'PixelArena Mini — Mortal Kombat Edition',
    slug: 'pixelarena-mini-mortal-kombat',
    description:
      'Para os fãs do jogo mais sangrento da história. Arte lateral com o icônico Scorpion lançando seu arpão, ilustrada por Carlos Fuentes. Tela 19" com controles configurados com os combos clássicos do MK. Cores vermelho e preto com detalhes dourados. Som potente de 30W com grave encorpado para os efeitos de golpes. Vem com poster autografado pelo artista e encartado no interior do gabinete.',
    shortDescription: 'Edição limitada Mortal Kombat com arte exclusiva',
    price: 3100,
    comparePrice: 3500,
    sku: 'PA-MINI-MK-007',
    stock: 7,
    featured: false,
    categorySlug: 'bartop-classico',
    images: [
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    ],
  },
  {
    name: 'PixelArena Pro — Double Dragon',
    slug: 'pixelarena-pro-double-dragon',
    description:
      'Dois joysticks, infinitas brigas. Bartop especializado em beat \'em ups com dois conjuntos de controles para jogatina cooperativa. Tela 22" posicionada levemente inclinada para melhor ergonomia. Catálogo especial com mais de 500 beat \'em ups pré-instalados: Double Dragon, Final Fight, Streets of Rage, Cadillacs & Dinosaurs e muito mais. Estrutura com grip antiderrapante nas laterais.',
    shortDescription: 'Bartop 2 players especializado em beat\'em ups cooperativos',
    price: 3800,
    comparePrice: 4200,
    sku: 'PA-PRO-DD-008',
    stock: 5,
    featured: false,
    categorySlug: 'bartop-classico',
    images: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800',
    ],
  },
  {
    name: 'PixelArena Slim — Desk Edition',
    slug: 'pixelarena-slim-desk',
    description:
      'O menor e mais elegante da família. Projetado para caber em qualquer mesa sem ocupar espaço. Apenas 35cm de largura por 45cm de altura. Tela 15" IPS com resolução excelente. Alimentado via USB-C podendo funcionar conectado a qualquer fonte de 65W. Som embutido de 10W com opção de fone via P2. Ideal para colecionadores que querem montar uma coleção diversa sem perder espaço.',
    shortDescription: 'O bartop mais compacto do mercado, cabe em qualquer mesa',
    price: 2100,
    comparePrice: 2400,
    sku: 'PA-SLIM-DESK-009',
    stock: 12,
    featured: false,
    categorySlug: 'bartop-classico',
    images: [
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    ],
  },
  {
    name: 'ArcadeTable Luxury — Madeira Nobre',
    slug: 'arcadetable-luxury-madeira-nobre',
    description:
      'Para quem não abre mão do luxo. Mesa cocktail com tampo em madeira jequitibá maciça, polida à mão e envernizada com 8 demãos de verniz náutico. Pernas torneadas em madeira maciça com acabamento de móvel de luxo. Tela 24" embutida com borda invisível. Vidro temperado com laminação anti-UV. Cada peça é única — variações naturais da madeira fazem parte da beleza do produto.',
    shortDescription: 'Mesa cocktail em madeira nobre com acabamento artesanal premium',
    price: 7200,
    comparePrice: null,
    sku: 'PA-TABLE-LUX-010',
    stock: 2,
    featured: false,
    categorySlug: 'cocktail-table',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
    ],
  },
  {
    name: 'PixelArena Pedestal — Galaga Edition',
    slug: 'pixelarena-pedestal-galaga',
    description:
      'Fliperama pedestal inspirado nas máquinas verticais dos anos 80. Design estreito e alto, com apenas 60cm de largura — ideal para espaços menores. Tela 26" em formato vertical 9:16 para jogos shoot \'em up na proporção original. Catálogo especial com 300 shooters: Galaga, Space Invaders, Defender, 1942, R-Type. Iluminação LED lateral em roxo e laranja. Som surround 2.1.',
    shortDescription: 'Pedestal vertical para shoot\'em ups com 300+ jogos espaciais',
    price: 5900,
    comparePrice: 6500,
    sku: 'PA-PED-GAL-011',
    stock: 3,
    featured: false,
    categorySlug: 'pedestal-full-size',
    images: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800',
    ],
  },
  {
    name: 'PixelArena Pro — Tekken Edition',
    slug: 'pixelarena-pro-tekken',
    description:
      'O bartop dos lutadores. Especializado em jogos de luta 3D com joysticks arcade japoneses de última geração. Tela 24" com taxa de atualização de 144Hz para movimentos fluidos sem lag. Sistema de input lag ultra-baixo de 1ms essencial para jogos de luta competitivos. Catálogo com todos os Tekken, Virtua Fighter, Soul Calibur e Soul Blade. Suporte a controles externos via USB e Bluetooth.',
    shortDescription: 'Bartop 144Hz para jogos de luta competitivos',
    price: 4500,
    comparePrice: 5000,
    sku: 'PA-PRO-TEK-012',
    stock: 4,
    featured: true,
    categorySlug: 'bartop-classico',
    images: [
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
    ],
  },
]

const COUPONS = [
  { code: 'BEMVINDO10', type: CouponType.PERCENTAGE, value: 10, minOrderValue: 3000, maxUses: 100 },
  { code: 'NATAL2024', type: CouponType.PERCENTAGE, value: 15, minOrderValue: 5000, maxUses: 50 },
  { code: 'FRETEGRATIS', type: CouponType.FIXED, value: 350, minOrderValue: 4000, maxUses: 200 },
  { code: 'VIP500', type: CouponType.FIXED, value: 500, minOrderValue: 6000, maxUses: 20 },
  { code: 'PRIMEIRO', type: CouponType.PERCENTAGE, value: 5, minOrderValue: null, maxUses: 500 },
]

const CUSTOMER_NAMES = [
  'Ana Silva', 'Bruno Oliveira', 'Carla Santos', 'Diego Ferreira', 'Elena Costa',
  'Felipe Rodrigues', 'Gabriela Lima', 'Henrique Souza', 'Isabela Martins', 'João Pereira',
  'Karina Alves', 'Leonardo Barbosa', 'Marina Carvalho', 'Nelson Dias', 'Olívia Gomes',
  'Pedro Nascimento', 'Quintina Araújo', 'Rafael Freitas', 'Sabrina Cardoso', 'Tiago Ribeiro',
  'Úrsula Campos', 'Vinícius Correia', 'Wendy Melo', 'Xavier Pinto', 'Yasmin Rocha',
  'Zara Monteiro', 'Adriano Teixeira', 'Beatriz Cunha', 'Caio Batista', 'Diana Moraes',
  'Eduardo Castro', 'Fernanda Neves', 'Gustavo Moreira', 'Helena Cavalcante', 'Igor Pires',
  'Juliana Macedo', 'Klaus Ramos', 'Larissa Azevedo', 'Marcos Medeiros', 'Nathalia Borges',
  'Otávio Andrade', 'Paula Mendes', 'Quirino Lopes', 'Renata Pacheco', 'Samuel Xavier',
  'Tatiana Figueiredo', 'Ulisses Braga', 'Valentina Queiroz', 'William Santana', 'Xênia Torres',
]

const TESTIMONIALS_BODIES = [
  'Chegou antes do prazo, embalagem impecável. A máquina é simplesmente perfeita, meu filho não para de jogar!',
  'Comprei para o meu bar e os clientes adoram. Já triplicou o tempo de permanência na mesa.',
  'Qualidade artesanal que você sente ao tocar. Gabriel pessoalmente tirou todas as minhas dúvidas por WhatsApp.',
  'Os joysticks são incrivelmente responsivos. Para jogos de luta competitivos é perfeito.',
  'A iluminação LED é linda demais. Cada cor combinando com o jogo que estou jogando.',
  'Presenteei meu marido e ele chorou de saudade da infância. Melhor presente que já dei.',
]

function randomBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomDate(daysAgo: number) {
  const date = new Date()
  date.setDate(date.getDate() - randomBetween(0, daysAgo))
  return date
}

async function main() {
  console.log('🌱 Iniciando seed da PixelArena...')

  // Admin
  const adminPassword = await bcrypt.hash('Admin@2024', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'gabriel@pixelarena.com.br' },
    update: {},
    create: {
      name: 'Gabriel Motta',
      email: 'gabriel@pixelarena.com.br',
      password: adminPassword,
      role: UserRole.SUPER_ADMIN,
      phone: '41999990001',
      tags: [],
    },
  })
  console.log('✅ Admin criado:', admin.email)

  // Categories
  const categoryMap: Record<string, string> = {}
  for (const cat of CATEGORIES) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    })
    categoryMap[cat.slug] = created.id
  }
  console.log('✅ 3 categorias criadas')

  // Products
  const productIds: string[] = []
  for (const p of PRODUCTS) {
    const { images, categorySlug, ...data } = p
    const product = await prisma.product.upsert({
      where: { slug: data.slug },
      update: {},
      create: {
        ...data,
        price: data.price,
        comparePrice: data.comparePrice ?? undefined,
        categoryId: categoryMap[categorySlug],
        images: {
          create: images.map((url, i) => ({
            url,
            alt: `${data.name} - foto ${i + 1}`,
            order: i,
          })),
        },
      },
    })
    productIds.push(product.id)
  }
  console.log('✅ 12 produtos criados')

  // Coupons
  for (const c of COUPONS) {
    await prisma.coupon.upsert({
      where: { code: c.code },
      update: {},
      create: {
        ...c,
        value: c.value,
        minOrderValue: c.minOrderValue ?? undefined,
      },
    })
  }
  console.log('✅ 5 cupons criados')

  // Customers
  const customerPassword = await bcrypt.hash('Cliente@2024', 10)
  const customerIds: string[] = []

  for (let i = 0; i < 50; i++) {
    const name = CUSTOMER_NAMES[i]
    const email = `${name.toLowerCase().replace(/[^a-z]/g, '.')}@email.com`
    const tags = []
    if (i < 5) tags.push('VIP')
    else if (i < 20) tags.push('RECURRENT')
    else if (i > 40) tags.push('INACTIVE')
    else tags.push('NEW')

    const customer = await prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        name,
        email,
        password: customerPassword,
        role: UserRole.CUSTOMER,
        phone: `4199${String(randomBetween(10000000, 99999999))}`,
        tags,
        addresses: {
          create: {
            label: 'Casa',
            street: `Rua das Flores`,
            number: String(randomBetween(1, 999)),
            neighborhood: 'Centro',
            city: ['Curitiba', 'São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Porto Alegre'][i % 5],
            state: ['PR', 'SP', 'RJ', 'MG', 'RS'][i % 5],
            zipCode: `8000${String(randomBetween(1000, 9999))}`,
            isDefault: true,
          },
        },
      },
      include: { addresses: true },
    })
    customerIds.push(customer.id)
  }
  console.log('✅ 50 clientes criados')

  // Orders
  const statuses = [
    OrderStatus.PENDING,
    OrderStatus.PAYMENT_CONFIRMED,
    OrderStatus.IN_PRODUCTION,
    OrderStatus.SHIPPED,
    OrderStatus.DELIVERED,
    OrderStatus.DELIVERED,
    OrderStatus.DELIVERED,
  ]
  const paymentMethods = [PaymentMethod.PIX, PaymentMethod.CREDIT_CARD, PaymentMethod.BOLETO]
  let orderCount = 0

  for (let i = 0; i < 200; i++) {
    const customerId = customerIds[i % customerIds.length]
    const customer = await prisma.user.findUnique({
      where: { id: customerId },
      include: { addresses: true },
    })
    if (!customer || !customer.addresses[0]) continue

    const status = statuses[i % statuses.length]
    const paymentMethod = paymentMethods[i % paymentMethods.length]
    const productId = productIds[i % productIds.length]
    const product = PRODUCTS[i % PRODUCTS.length]
    const qty = randomBetween(1, 2)
    const unitPrice = product.price
    const subtotal = unitPrice * qty
    const shippingCost = randomBetween(150, 450)
    const total = subtotal + shippingCost

    const orderNumber = `PA${String(2024001 + i).padStart(7, '0')}`

    await prisma.order.create({
      data: {
        orderNumber,
        userId: customerId,
        shippingAddressId: customer.addresses[0].id,
        status,
        paymentMethod,
        paymentStatus: status === OrderStatus.PENDING ? PaymentStatus.PENDING : PaymentStatus.APPROVED,
        subtotal,
        shippingCost,
        discount: 0,
        total,
        createdAt: randomDate(180),
        items: {
          create: {
            productId,
            quantity: qty,
            unitPrice,
            totalPrice: unitPrice * qty,
          },
        },
      },
    })
    orderCount++
  }
  console.log(`✅ ${orderCount} pedidos criados`)

  // Reviews
  const reviewTitles = [
    'Simplesmente incrível!',
    'Melhor compra da minha vida',
    'Qualidade artesanal impecável',
    'Chegou perfeito, super recomendo',
    'Os joysticks são fantásticos',
    'Meu bar virou ponto turístico',
  ]
  for (let i = 0; i < 30; i++) {
    const customerId = customerIds[i]
    const productId = productIds[i % productIds.length]
    try {
      await prisma.review.create({
        data: {
          productId,
          userId: customerId,
          rating: randomBetween(4, 5),
          title: reviewTitles[i % reviewTitles.length],
          body: TESTIMONIALS_BODIES[i % TESTIMONIALS_BODIES.length],
          approved: true,
        },
      })
    } catch {}
  }
  console.log('✅ 30 avaliações criadas')

  // Update avgRating on products
  for (const pid of productIds) {
    const agg = await prisma.review.aggregate({
      where: { productId: pid, approved: true },
      _avg: { rating: true },
      _count: { rating: true },
    })
    await prisma.product.update({
      where: { id: pid },
      data: {
        avgRating: agg._avg.rating ?? 0,
        reviewCount: agg._count.rating,
      },
    })
  }

  // Banners
  await prisma.banner.createMany({
    data: [
      {
        title: 'Fliperamas Artesanais do Sul do Brasil',
        subtitle: 'Mais de 10.000 jogos clássicos numa máquina feita à mão por Gabriel Motta',
        imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1920',
        linkUrl: '/catalogo',
        linkText: 'Ver Catálogo',
        position: 0,
        active: true,
      },
      {
        title: 'Coleção Edições Limitadas 2024',
        subtitle: 'Street Fighter, Mortal Kombat e Tekken — numeradas e com certificado',
        imageUrl: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=1920',
        linkUrl: '/catalogo?featured=true',
        linkText: 'Ver Edições Limitadas',
        position: 1,
        active: true,
      },
      {
        title: 'Para Bares e Restaurantes',
        subtitle: 'Estrutura reforçada, garantia comercial de 2 anos e suporte técnico',
        imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920',
        linkUrl: '/catalogo?categoryId=cocktail-table',
        linkText: 'Ver Cocktail Tables',
        position: 2,
        active: true,
      },
    ],
    skipDuplicates: true,
  })
  console.log('✅ 3 banners criados')

  console.log('\n🎮 Seed concluído com sucesso!')
  console.log('📧 Admin: gabriel@pixelarena.com.br')
  console.log('🔑 Senha admin: Admin@2024')
  console.log('📧 Clientes: [nome]@email.com')
  console.log('🔑 Senha clientes: Cliente@2024')
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
