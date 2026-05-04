'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { useEffect, useState } from 'react'

// ✅ load 3D chỉ ở client
const Scene3D = dynamic(
  () => import('@/components/3d/Scene3D').then((m) => m.Scene3D),
  {
    ssr: false,
    loading: () => <div className="w-full h-full" />,
  }
)

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 1.8 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      
      {/* ✅ 3D chỉ render khi mounted */}
      <div className="absolute inset-0 z-0">
        {mounted && <Scene3D />}
      </div>

      {/* overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-transparent via-background/20 to-background pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-background/80 via-transparent to-background/30 pointer-events-none" />
      <div className="absolute inset-0 z-[1] grid-overlay opacity-30 pointer-events-none" />

      {/* content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground border border-border rounded-full px-4 py-1.5 glass">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available for new opportunities
            </span>
          </motion.div>

          {/* greeting */}
          <motion.div variants={itemVariants} className="font-mono text-sm text-muted-foreground mb-2">
            <span className="text-cyan-400">{'> '}</span>Hello, there. My name is
          </motion.div>

          {/* name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold font-display leading-tight mb-4"
          >
            Le Quang <span className="gradient-text">Long</span>
          </motion.h1>

          {/* ✅ FIX: TypeAnimation chỉ chạy client */}
          <motion.div variants={itemVariants} className="text-xl md:text-2xl font-mono text-muted-foreground mb-6 h-9">
            <span className="text-cyan-400/60">{'// '}</span>

            {mounted ? (
              <TypeAnimation
                sequence={[
                  'Frontend Developer',
                  2000,
                  'UI/UX Enthusiast',
                  2000,
                  'Web Craftsman',
                  2000,
                  'JavaScript Developer',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-foreground"
              />
            ) : (
              // fallback để SSR không mismatch
              <span className="text-foreground">Frontend Developer</span>
            )}

            <span className="text-cyan-400 animate-[cursorBlink_1s_step-end_infinite]">_</span>
          </motion.div>

          {/* description */}
          <motion.p
            variants={itemVariants}
            className="text-muted-foreground max-w-xl leading-relaxed mb-8"
          >
            A passionate frontend developer from{' '}
            <span className="text-foreground">Vietnam 🇻🇳</span>. I build modern,
            performant web experiences with a focus on clean code, thoughtful
            UI/UX, and pixel-perfect design.
          </motion.p>

          {/* buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <button onClick={scrollToProjects} className="btn-primary">
              View My Work
            </button>
            <button onClick={scrollToContact} className="btn-outline">
              Get in Touch
            </button>
          </motion.div>

          {/* stats */}
          <motion.div variants={itemVariants} className="mt-12 flex flex-wrap gap-8">
            {[
              { value: '2+', label: 'Years Learning' },
              { value: '10+', label: 'Projects Built' },
              { value: '5+', label: 'Tech Stacks' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-2xl font-bold font-mono gradient-text">{stat.value}</span>
                <span className="text-xs text-muted-foreground font-mono">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs text-muted-foreground/60">scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-cyan-400/60 to-transparent"
        />
      </motion.div>
    </section>
  )
}