import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface TypewriterTextProps {
  texts: string[]
  speed?: number
  deleteSpeed?: number
  pauseMs?: number
  className?: string
}

export function TypewriterText({ texts, speed = 80, deleteSpeed = 40, pauseMs = 2000, className }: TypewriterTextProps) {
  const [displayed, setDisplayed] = useState('')
  const [idx, setIdx] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = texts[idx]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting && displayed === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs)
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false)
      setIdx((i) => (i + 1) % texts.length)
    } else {
      timeout = setTimeout(
        () => {
          setDisplayed(
            isDeleting
              ? current.slice(0, displayed.length - 1)
              : current.slice(0, displayed.length + 1)
          )
        },
        isDeleting ? deleteSpeed : speed
      )
    }

    return () => clearTimeout(timeout)
  }, [displayed, idx, isDeleting, texts, speed, deleteSpeed, pauseMs])

  return (
    <span className={cn('', className)}>
      {displayed}
      <span className="inline-block w-0.5 h-[1em] bg-arcade-orange ml-1 animate-pulse" />
    </span>
  )
}
