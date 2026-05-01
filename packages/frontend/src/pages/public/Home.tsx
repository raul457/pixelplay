import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, Zap, Shield, Truck, Award, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { HelmetProvider, Helmet } from 'react-helmet-async'
import { ParticlesCanvas } from '@/components/common/ParticlesCanvas'
import { TypewriterText } from '@/components/common/TypewriterText'
import { GlitchText } from '@/components/common/GlitchText'
import { AnimatedCounter } from '@/components/common/AnimatedCounter'
import { ProductCard } from '@/components/product/ProductCard'
import { ProductSkeleton } from '@/components/product/ProductSkeleton'
import { productsService } from '@/services/products'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import { useState } from 'react'

const TESTIMONIALS = [
  { name: 'Bruno Oliveira', city: 'Curitiba/PR', rating: 5, text: 'Chegou antes do prazo, embalagem impecável. A máquina é simplesmente perfeita, meu filho não para de jogar!' },
  { name: 'Carla Santos', city: 'São Paulo/SP', rating: 5, text: 'Comprei para o meu bar e os clientes adoram. Já triplicou o tempo de permanência na mesa.' },
  { name: 'Rafael Freitas', city: 'Porto Alegre/RS', rating: 5, text: 'Os joysticks são incrivelmente responsivos. Qualidade artesanal que você sente ao tocar.' },
  { name: 'Marina Carvalho', city: 'Rio de Janeiro/RJ', rating: 5, text: 'Presenteei meu marido e ele chorou de saudade da infância. Melhor presente que já dei.' },
]

const STATS = [
  { label: 'Máquinas Entregues', value: 847, suffix: '+' },
  { label: 'Clientes Satisfeitos', value: 98, suffix: '%' },
  { label: 'Jogos Incluídos', value: 10000, suffix: '+' },
  { label: 'Anos de Experiência', value: 6, suffix: '+' },
]

const FEATURES = [
  { icon: Zap, title: 'LED RGB Personalizável', desc: 'Iluminação que pulsa com o jogo. 16 milhões de cores.' },
  { icon: Shield, title: 'Garantia de 1 Ano', desc: 'Cobertura completa em peças e mão de obra.' },
  { icon: Truck, title: 'Entrega para o Brasil', desc: 'Embalagem reforçada, seguro de transporte incluso.' },
  { icon: Award, title: 'Feito à Mão', desc: 'Cada unidade numerada e assinada pelo fundador.' },
]

export function Home() {
  const [testimonialIdx, setTestimonialIdx] = useState(0)
  const { ref: statsRef, isIntersecting: statsVisible } = useIntersectionObserver()

  const { data: featured, isLoading } = useQuery({
    queryKey: ['products', 'featured'],
    queryFn: productsService.featured,
  })

  return (
    <>
      <Helmet>
        <title>PixelArena — Fliperamas Bartop Artesanais</title>
        <meta name="description" content="Fliperamas bartop artesanais feitos à mão em Curitiba. Mais de 10.000 jogos clássicos, madeira MDF premium, tela Full HD." />
      </Helmet>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <ParticlesCanvas />

        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-arcade-orange/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-arcade-cyan/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-display text-xs text-arcade-cyan tracking-widest mb-6 block animate-neon-pulse">
              EST. 2018 · CURITIBA/PR
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-3xl md:text-5xl lg:text-6xl text-white leading-tight mb-4"
          >
            <GlitchText text="PIXEL" />
            <span className="text-gradient-orange ml-3">ARENA</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-xl md:text-3xl font-body font-bold text-gray-200 mb-2 h-10"
          >
            <TypewriterText
              texts={[
                'Fliperamas Artesanais',
                '+10.000 Jogos Clássicos',
                'Feito com Amor em Curitiba',
                'Entrega para Todo o Brasil',
              ]}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg mb-8 font-body"
          >
            Cada máquina é montada à mão por Gabriel Motta com madeira MDF premium,
            tela Full HD e sistema RetroPie pré-configurado.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/catalogo"
              className="btn-led flex items-center gap-2 bg-arcade-orange text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-orange-600 transition-colors group"
            >
              Ver Catálogo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/sobre"
              className="flex items-center gap-2 border border-arcade-cyan/50 text-arcade-cyan px-8 py-4 rounded-lg font-bold text-lg hover:bg-arcade-cyan/10 transition-colors"
            >
              Nossa História
            </Link>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 8, 0] }}
            transition={{ opacity: { delay: 1.5 }, y: { duration: 1.5, repeat: Infinity } }}
            className="mt-16 flex flex-col items-center gap-2"
          >
            <span className="text-xs text-gray-500 uppercase tracking-widest">Role para ver mais</span>
            <div className="w-0.5 h-8 bg-gradient-to-b from-arcade-orange to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section
        ref={statsRef as React.RefObject<HTMLElement>}
        className="py-16 bg-gradient-to-r from-arcade-navy via-arcade-card to-arcade-navy border-y border-arcade-border"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-3xl md:text-4xl text-arcade-orange mb-2">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    start={statsVisible}
                    className="neon-orange"
                  />
                </div>
                <p className="text-gray-400 font-body text-sm uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="font-display text-xs text-arcade-cyan tracking-widest mb-3 block">POR QUE ESCOLHER</span>
            <h2 className="font-body font-bold text-3xl md:text-4xl text-white">
              Qualidade <span className="text-gradient-orange">Artesanal</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 rounded-xl text-center hover:border-arcade-orange/40 transition-colors group"
              >
                <div className="w-12 h-12 bg-arcade-orange/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-arcade-orange/20 transition-colors">
                  <feat.icon className="w-6 h-6 text-arcade-orange" />
                </div>
                <h3 className="font-body font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-gray-400 text-sm">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-20 bg-arcade-card/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="font-display text-xs text-arcade-cyan tracking-widest mb-2 block">NOSSOS PRODUTOS</span>
              <h2 className="font-body font-bold text-3xl md:text-4xl text-white">
                Máquinas em <span className="text-gradient-orange">Destaque</span>
              </h2>
            </div>
            <Link
              to="/catalogo"
              className="hidden md:flex items-center gap-1 text-arcade-orange hover:text-orange-400 font-semibold transition-colors"
            >
              Ver Todos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => <ProductSkeleton key={i} />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured?.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="mt-8 text-center md:hidden">
            <Link to="/catalogo" className="btn-led inline-flex items-center gap-2 bg-arcade-orange text-white px-6 py-3 rounded-lg font-bold">
              Ver Todos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FOUNDER STORY */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden gradient-border">
                <img
                  src="https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800"
                  alt="Gabriel Motta na oficina"
                  className="w-full h-full object-cover scanlines"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 glass p-4 rounded-xl border border-arcade-orange/30">
                <p className="font-display text-xs text-arcade-orange">Gabriel Motta</p>
                <p className="text-gray-400 text-xs mt-1">Fundador & Artesão</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="font-display text-xs text-arcade-cyan tracking-widest mb-3 block">NOSSA HISTÓRIA</span>
              <h2 className="font-body font-bold text-3xl md:text-4xl text-white mb-6">
                Da Garagem ao <span className="text-gradient-orange">Brasil Inteiro</span>
              </h2>
              <div className="space-y-4 text-gray-300 font-body leading-relaxed">
                <p>
                  Em 2018, Gabriel Motta era engenheiro de games numa grande empresa em Curitiba.
                  Por dentro, sabia que estava faltando algo. Faltava o cheiro da madeira, o calor
                  da solda, o prazer de criar algo físico com as próprias mãos.
                </p>
                <p>
                  Ele largou o emprego, transformou sua garagem em oficina e passou 6 meses
                  desenvolvendo o primeiro protótipo. O resultado foi tão bom que amigos
                  pediram um igual. Depois mais amigos. Depois estranhos.
                </p>
                <p>
                  Hoje a PixelArena entrega fliperamas artesanais para todo o Brasil,
                  cada um numerado e assinado. A garagem cresceu, mas o amor artesanal permanece.
                </p>
              </div>
              <Link
                to="/sobre"
                className="inline-flex items-center gap-2 mt-6 text-arcade-orange font-bold hover:gap-3 transition-all"
              >
                Ler a história completa <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-arcade-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="font-display text-xs text-arcade-cyan tracking-widest mb-3 block">DEPOIMENTOS</span>
            <h2 className="font-body font-bold text-3xl md:text-4xl text-white">
              O Que Dizem Nossos <span className="text-gradient-orange">Clientes</span>
            </h2>
          </div>

          <div className="max-w-2xl mx-auto">
            <motion.div
              key={testimonialIdx}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="glass p-8 rounded-2xl text-center"
            >
              <div className="flex justify-center mb-4">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-200 text-lg font-body leading-relaxed italic mb-6">
                "{TESTIMONIALS[testimonialIdx].text}"
              </p>
              <p className="font-bold text-white">{TESTIMONIALS[testimonialIdx].name}</p>
              <p className="text-gray-400 text-sm">{TESTIMONIALS[testimonialIdx].city}</p>
            </motion.div>

            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={() => setTestimonialIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                className="w-10 h-10 rounded-full border border-arcade-border hover:border-arcade-orange text-gray-400 hover:text-arcade-orange flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestimonialIdx(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${i === testimonialIdx ? 'bg-arcade-orange' : 'bg-arcade-border'}`}
                />
              ))}
              <button
                onClick={() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)}
                className="w-10 h-10 rounded-full border border-arcade-border hover:border-arcade-orange text-gray-400 hover:text-arcade-orange flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative gradient-border rounded-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-arcade-navy to-arcade-card p-12 md:p-16 text-center">
              <ParticlesCanvas />
              <div className="relative z-10">
                <h2 className="font-display text-2xl md:text-3xl text-white mb-4 neon-orange">
                  PRONTO PARA JOGAR?
                </h2>
                <p className="text-gray-300 text-lg mb-8 max-w-lg mx-auto">
                  Cada fliperama leva até 30 dias para ficar pronto. Reserve o seu hoje.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/catalogo"
                    className="btn-led bg-arcade-orange text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-orange-600 transition-colors"
                  >
                    Escolher Meu Fliperama
                  </Link>
                  <Link
                    to="/contato"
                    className="border border-arcade-cyan text-arcade-cyan px-8 py-4 rounded-lg font-bold text-lg hover:bg-arcade-cyan/10 transition-colors"
                  >
                    Falar com Gabriel
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
