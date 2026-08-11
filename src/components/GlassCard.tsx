import type { ReactNode } from 'react'

interface GlassCardProps {
  title?: string
  children: ReactNode
  className?: string
}

export function GlassCard({ title, children, className = '' }: GlassCardProps) {
  return (
    <section className={`glass-card ${className}`.trim()} aria-label={title}>
      {title ? <h2>{title}</h2> : null}
      {children}
    </section>
  )
}
