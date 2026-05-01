import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { AnimatedCounter } from '@/components/common/AnimatedCounter'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

const TIMELINE = [
  { year: '2018', title: 'O Começo na Garagem', desc: 'Gabriel Motta larga o emprego como engenheiro de games e começa a montar o primeiro protótipo na garagem de sua casa no CIC, Curitiba.' },
  { year: '2019', title: 'Primeiras 10 Unidades', desc: 'Boca a boca leva as primeiras 10 unidades para clientes de Curitiba e região. Cada uma entregue pessoalmente por Gabriel.' },
  { year: '2020', title: 'Expansão Nacional', desc: 'Com a pandemia, a demanda por entretenimento em casa explode. A PixelArena começa a entregar para todo o Brasil.' },
  { year: '2021', title: 'Equipe Própria', desc: 'Gabriel contrata os primeiros dois artesãos. A garagem vira uma oficina profissional de 80m² com equipamentos modernos.' },
  { year: '2022', title: 'Edições Limitadas', desc: 'Lançamento das primeiras edições limitadas em parceria com artistas locais. Street Fighter Edition esgota em 48h.' },
  { year: '2023', title: 'Painel Admin & E-commerce', desc: 'Lançamento do site e-commerce completo. Mais de 500 pedidos nos primeiros 3 meses.' },
  { year: '2024', title: 'Referência Nacional', desc: 'PixelArena é citada em revistas especializadas como referência em fliperamas artesanais no Brasil. +800 clientes satisfeitos.' },
]

const TEAM = [
  { name: 'Gabriel Motta', role: 'Fundador & Artesão-Chefe', bio: 'Ex-engenheiro de games, apaixonado por retro gaming desde os 8 anos.' },
  { name: 'Amanda Ferraz', role: 'Design & Arte Lateral', bio: 'Formada em Belas Artes pela UFPR, responsável pelas artes exclusivas.' },
  { name: 'Roberto Lima', role: 'Técnico de Eletrônica', bio: '15 anos de experiência em eletrônica, especialista em sistemas RetroPie.' },
  { name: 'Thaís Ramos', role: 'Atendimento & Logística', bio: 'Garante que cada máquina chegue perfeita na casa do cliente.' },
]

export function About() {
  const { ref: statsRef, isIntersecting } = useIntersectionObserver()

  return (
    <>
      <Helmet>
        <title>Nossa História — PixelArena</title>
        <meta name="description" content="Conheça a história da PixelArena, fundada em 2018 por Gabriel Motta em Curitiba/PR. Fliperamas artesanais com amor pelo retro gaming." />
      </Helmet>

      <div className="pt-24 pb-20">
        {/* Hero */}
        <div className="relative overflow-hidden py-20 mb-20">
          <div className="absolute inset-0 bg-gradient-to-r from-arcade-orange/10 to-arcade-cyan/10" />
          <div className="container mx-auto px-4 relative z-10 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="font-display text-xs text-arcade-cyan tracking-widest mb-4 block">NOSSA HISTÓRIA</span>
              <h1 className="font-body font-bold text-4xl md:text-6xl text-white mb-6">
                Da Garagem ao <span className="text-gradient-orange">Brasil Inteiro</span>
              </h1>
              <p className="text-gray-300 text-xl max-w-2xl mx-auto">
                Como um engenheiro de games apaixonado transformou uma garagem em Curitiba
                numa referência nacional em fliperamas artesanais.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <section ref={statsRef as React.RefObject<HTMLElement>} className="py-16 bg-arcade-card/30 mb-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Máquinas Entregues', value: 847, suffix: '+' },
                { label: 'Cidades Atendidas', value: 213, suffix: '+' },
                { label: 'Anos de Experiência', value: 6, suffix: '+' },
                { label: 'Clientes Satisfeitos', value: 98, suffix: '%' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-display text-3xl text-arcade-orange mb-2">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} start={isIntersecting} />
                  </div>
                  <p className="text-gray-400 text-sm uppercase tracking-wide">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 mb-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="font-display text-xs text-arcade-cyan tracking-widest mb-3 block">JORNADA</span>
              <h2 className="font-body font-bold text-3xl text-white">Nossa Linha do Tempo</h2>
            </div>

            <div className="relative">
              {/* Line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-arcade-orange via-arcade-cyan to-arcade-orange hidden md:block" />

              <div className="space-y-8">
                {TIMELINE.map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className={`flex items-center gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    <div className="flex-1 md:text-right">
                      {i % 2 === 0 ? (
                        <div className="glass p-6 rounded-xl">
                          <p className="font-display text-xl text-arcade-orange mb-2">{item.year}</p>
                          <h3 className="font-body font-bold text-white text-lg mb-2">{item.title}</h3>
                          <p className="text-gray-400">{item.desc}</p>
                        </div>
                      ) : <div className="hidden md:block" />}
                    </div>

                    {/* Center dot */}
                    <div className="hidden md:flex w-4 h-4 bg-arcade-orange rounded-full border-4 border-arcade-bg shrink-0 neon-border-orange" />

                    <div className="flex-1">
                      {i % 2 !== 0 ? (
                        <div className="glass p-6 rounded-xl">
                          <p className="font-display text-xl text-arcade-orange mb-2">{item.year}</p>
                          <h3 className="font-body font-bold text-white text-lg mb-2">{item.title}</h3>
                          <p className="text-gray-400">{item.desc}</p>
                        </div>
                      ) : <div className="hidden md:block" />}
                    </div>

                    {/* Mobile card */}
                    <div className="md:hidden flex-1">
                      {i % 2 === 0 ? null : (
                        <div className="glass p-6 rounded-xl">
                          <p className="font-display text-xl text-arcade-orange mb-2">{item.year}</p>
                          <h3 className="font-body font-bold text-white text-lg mb-2">{item.title}</h3>
                          <p className="text-gray-400">{item.desc}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 bg-arcade-card/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="font-display text-xs text-arcade-cyan tracking-widest mb-3 block">A EQUIPE</span>
              <h2 className="font-body font-bold text-3xl text-white">Quem Faz Acontecer</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TEAM.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-6 rounded-xl text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-arcade-orange to-arcade-cyan rounded-full mx-auto mb-4 flex items-center justify-center font-display text-white text-lg">
                    {member.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                  </div>
                  <h3 className="font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-arcade-orange text-sm font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-400 text-sm">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Workshop Gallery */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="font-display text-xs text-arcade-cyan tracking-widest mb-3 block">OFICINA</span>
              <h2 className="font-body font-bold text-3xl text-white">Onde a Magia Acontece</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600',
                'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600',
                'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
                'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600',
                'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600',
                'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
              ].map((url, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="aspect-square rounded-xl overflow-hidden scanlines"
                >
                  <img src={url} alt={`Oficina ${i+1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
