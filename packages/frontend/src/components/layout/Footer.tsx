import { Link } from 'react-router-dom'
import { Gamepad2, Instagram, MessageCircle, MapPin, Phone, Mail } from 'lucide-react'
import { BRAND } from '@pixel-arena/shared'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-arcade-navy border-t border-arcade-border mt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded bg-arcade-orange flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-sm text-white">PixelArena</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Fliperamas bartop artesanais feitos à mão em Curitiba/PR desde {BRAND.founded}. Por {BRAND.founder}, com amor pelo retro.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/${BRAND.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-green-600 flex items-center justify-center hover:bg-green-500 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://instagram.com/pixelarena"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center hover:opacity-80 transition-opacity"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-body font-bold text-white uppercase tracking-wide mb-4 text-sm">Navegação</h3>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/catalogo', label: 'Catálogo' },
                { to: '/sobre', label: 'Nossa História' },
                { to: '/contato', label: 'Contato' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-gray-400 hover:text-arcade-orange transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Produtos */}
          <div>
            <h3 className="font-body font-bold text-white uppercase tracking-wide mb-4 text-sm">Produtos</h3>
            <ul className="space-y-2">
              {[
                { to: '/catalogo?categoryId=bartop-classico', label: 'Bartop Clássico' },
                { to: '/catalogo?categoryId=cocktail-table', label: 'Cocktail Table' },
                { to: '/catalogo?categoryId=pedestal-full-size', label: 'Pedestal Full Size' },
                { to: '/catalogo?featured=true', label: 'Edições Limitadas' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-gray-400 hover:text-arcade-orange transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-body font-bold text-white uppercase tracking-wide mb-4 text-sm">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-arcade-orange mt-0.5 shrink-0" />
                <span>{BRAND.address}</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-arcade-orange shrink-0" />
                <span>{BRAND.phone}</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-arcade-orange shrink-0" />
                <span>{BRAND.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-arcade-border mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs text-center md:text-left">
            © {currentYear} PixelArena. Todos os direitos reservados. Curitiba/PR.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>Pagamento seguro</span>
            <span className="text-arcade-orange">●</span>
            <span>Parcelas em até 12x</span>
            <span className="text-arcade-orange">●</span>
            <span>Frete para todo o Brasil</span>
          </div>
        </div>
      </div>

      {/* WhatsApp floating button */}
      <a
        href={`https://wa.me/${BRAND.whatsapp}?text=Olá! Vim pelo site e tenho interesse em um fliperama.`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-400 transition-colors animate-float"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>
    </footer>
  )
}
