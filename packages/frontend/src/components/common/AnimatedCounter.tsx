import { useCounterAnimation } from '@/hooks/useCounterAnimation'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import { cn } from '@/lib/utils'

interface AnimatedCounterProps {
  value: number
  suffix?: string
  prefix?: string
  className?: string
  duration?: number
}

export function AnimatedCounter({ value, suffix = '', prefix = '', className, duration = 2000 }: AnimatedCounterProps) {
  const { ref, isIntersecting } = useIntersectionObserver()
  const count = useCounterAnimation(value, duration, isIntersecting)

  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>} className={cn('tabular-nums', className)}>
      {prefix}{count.toLocaleString('pt-BR')}{suffix}
    </span>
  )
}
