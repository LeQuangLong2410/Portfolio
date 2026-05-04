'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SectionWrapperProps {
  id: string
  children: React.ReactNode
  className?: string
  label?: string
  title?: string
  subtitle?: string
}

export function SectionWrapper({
  id,
  children,
  className,
  label,
  title,
  subtitle,
}: SectionWrapperProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section
      id={id}
      ref={ref}
      className={cn('relative py-24 md:py-32', className)}
    >
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {(label || title) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-12 md:mb-16"
          >
            {label && (
              <div className="section-label mb-3">
                <span className="text-cyan-400/60">{'// '}</span>
                {label}
              </div>
            )}
            {title && (
              <h2 className="text-3xl md:text-4xl font-bold font-display">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-muted-foreground max-w-xl">{subtitle}</p>
            )}
            <div className="mt-4 h-px w-16 bg-gradient-to-r from-cyan-400 to-emerald-400" />
          </motion.div>
        )}

        {children}
      </div>
    </section>
  )
}
