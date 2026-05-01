import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, MessageCircle, Send, ChevronDown, ChevronUp } from 'lucide-react'
import { contactSchema, type ContactInput, BRAND } from '@pixel-arena/shared'
import { api } from '@/services/api'
import { cn } from '@/lib/utils'

const FAQ = [
  { q: 'Qual o prazo de entrega?', a: 'Cada máquina é feita sob encomenda. O prazo médio de produção é 20 a 30 dias úteis após a confirmação do pagamento. Após pronto, a entrega varia por região.' },
  { q: 'Posso personalizar a arte lateral?', a: 'Sim! Oferecemos artes dos personagens clássicos ou você pode enviar uma arte personalizada. Personalizações avançadas têm custo adicional.' },
  { q: 'Quais jogos vêm pré-instalados?', a: 'Mais de 10.000 jogos de consoles como Atari, NES, SNES, Mega Drive, Neo Geo, Arcade CPS1/CPS2/CPS3, entre outros. A lista completa é enviada por e-mail.' },
  { q: 'A garantia cobre o quê?', a: 'A garantia de 1 ano cobre defeitos de fabricação em peças eletrônicas, mecânicas e estruturais. Não cobre danos por uso inadequado ou acidentes.' },
  { q: 'Vocês fazem instalação?', a: 'A instalação é plug-and-play — basta ligar na tomada. Para clientes de Curitiba/região, oferecemos instalação gratuita.' },
  { q: 'Posso parcelar?', a: 'Sim! Aceitamos parcelamento em até 12x sem juros no cartão de crédito, além de PIX e boleto.' },
]

export function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [success, setSuccess] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) })

  async function onSubmit(data: ContactInput) {
    setServerError('')
    try {
      await api.post('/contact', data)
      setSuccess(true)
      reset()
    } catch {
      setServerError('Erro ao enviar mensagem. Tente novamente.')
    }
  }

  return (
    <>
      <Helmet>
        <title>Contato — PixelArena</title>
        <meta name="description" content="Entre em contato com a PixelArena. Tire suas dúvidas, peça um orçamento ou fale com Gabriel." />
      </Helmet>

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="font-display text-xs text-arcade-cyan tracking-widest mb-3 block">FALE CONOSCO</span>
            <h1 className="font-body font-bold text-4xl md:text-5xl text-white mb-4">
              Entre em <span className="text-gradient-orange">Contato</span>
            </h1>
            <p className="text-gray-400 max-w-xl mx-auto">
              Tire suas dúvidas, peça um orçamento ou simplesmente diga oi.
              Gabriel responde pessoalmente todas as mensagens.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Info */}
            <div className="lg:col-span-2 space-y-6">
              {[
                { icon: Phone, label: 'Telefone / WhatsApp', value: BRAND.phone, href: `https://wa.me/${BRAND.whatsapp}` },
                { icon: Mail, label: 'E-mail', value: BRAND.email, href: `mailto:${BRAND.email}` },
                { icon: MapPin, label: 'Oficina', value: BRAND.address, href: null },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-arcade-orange/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-arcade-orange" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{label}</p>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="text-white hover:text-arcade-orange transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-white">{value}</p>
                    )}
                  </div>
                </div>
              ))}

              <a
                href={`https://wa.me/${BRAND.whatsapp}?text=Olá Gabriel! Tenho interesse em um fliperama.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-500 transition-colors w-full justify-center"
              >
                <MessageCircle className="w-5 h-5" />
                Conversar no WhatsApp
              </a>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="glass rounded-2xl p-8">
                <AnimatePresence mode="wait">
                  {success ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8"
                    >
                      <div className="w-16 h-16 bg-green-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Send className="w-8 h-8 text-green-400" />
                      </div>
                      <h3 className="font-bold text-white text-xl mb-2">Mensagem Enviada!</h3>
                      <p className="text-gray-400 mb-4">Gabriel vai te responder em breve.</p>
                      <button onClick={() => setSuccess(false)} className="text-arcade-orange hover:underline">
                        Enviar outra mensagem
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form key="form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-300 mb-1">Nome *</label>
                          <input
                            {...register('name')}
                            placeholder="Seu nome"
                            className={cn(
                              'w-full px-4 py-3 bg-arcade-bg border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors',
                              errors.name ? 'border-red-500' : 'border-arcade-border focus:border-arcade-orange'
                            )}
                          />
                          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-300 mb-1">E-mail *</label>
                          <input
                            {...register('email')}
                            type="email"
                            placeholder="seu@email.com"
                            className={cn(
                              'w-full px-4 py-3 bg-arcade-bg border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors',
                              errors.email ? 'border-red-500' : 'border-arcade-border focus:border-arcade-orange'
                            )}
                          />
                          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-1">Telefone</label>
                        <input
                          {...register('phone')}
                          placeholder="(41) 99999-0000"
                          className="w-full px-4 py-3 bg-arcade-bg border border-arcade-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-arcade-orange transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-1">Assunto *</label>
                        <input
                          {...register('subject')}
                          placeholder="Interesse em orçamento"
                          className={cn(
                            'w-full px-4 py-3 bg-arcade-bg border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors',
                            errors.subject ? 'border-red-500' : 'border-arcade-border focus:border-arcade-orange'
                          )}
                        />
                        {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject.message}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-1">Mensagem *</label>
                        <textarea
                          {...register('message')}
                          rows={5}
                          placeholder="Descreva sua dúvida ou interesse..."
                          className={cn(
                            'w-full px-4 py-3 bg-arcade-bg border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors resize-none',
                            errors.message ? 'border-red-500' : 'border-arcade-border focus:border-arcade-orange'
                          )}
                        />
                        {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
                      </div>

                      {serverError && <p className="text-red-400 text-sm">{serverError}</p>}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn-led flex items-center justify-center gap-2 bg-arcade-orange text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Enviar Mensagem
                          </>
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-20">
            <div className="text-center mb-10">
              <span className="font-display text-xs text-arcade-cyan tracking-widest mb-3 block">DÚVIDAS FREQUENTES</span>
              <h2 className="font-body font-bold text-3xl text-white">FAQ</h2>
            </div>
            <div className="max-w-2xl mx-auto space-y-3">
              {FAQ.map((item, i) => (
                <div key={i} className="glass rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-semibold text-white">{item.q}</span>
                    {openFaq === i
                      ? <ChevronUp className="w-5 h-5 text-arcade-orange shrink-0" />
                      : <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />}
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="px-5 pb-5 text-gray-400">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
