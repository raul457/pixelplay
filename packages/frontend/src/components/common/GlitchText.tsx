import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlitchTextProps {
  text: string
  className?: string
}

export function GlitchText({ text, className }: GlitchTextProps) {
  return (
    <span className={cn('relative inline-block', className)} aria-label={text}>
      <motion.span
        className="relative z-10"
        animate={{ opacity: [1, 1, 0.8, 1] }}
        transition={{ duration: 4, repeat: Infinity, times: [0, 0.9, 0.95, 1] }}
      >
        {text}
      </motion.span>

      {/* Glitch layer 1 */}
      <motion.span
        aria-hidden
        className="absolute inset-0 text-arcade-cyan"
        style={{ clipPath: 'inset(10% 0 60% 0)', mixBlendMode: 'screen' }}
        animate={{ x: [0, -2, 0, 3, 0], opacity: [0, 0.8, 0, 0.8, 0] }}
        transition={{ duration: 4, repeat: Infinity, times: [0, 0.1, 0.3, 0.4, 1], repeatDelay: 2 }}
      >
        {text}
      </motion.span>

      {/* Glitch layer 2 */}
      <motion.span
        aria-hidden
        className="absolute inset-0 text-arcade-orange"
        style={{ clipPath: 'inset(60% 0 10% 0)', mixBlendMode: 'screen' }}
        animate={{ x: [0, 2, 0, -2, 0], opacity: [0, 0.7, 0, 0.7, 0] }}
        transition={{ duration: 4, repeat: Infinity, times: [0, 0.15, 0.35, 0.45, 1], repeatDelay: 2 }}
      >
        {text}
      </motion.span>
    </span>
  )
}
