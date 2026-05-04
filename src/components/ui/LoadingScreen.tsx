'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(false)
  const [progress, setProgress] = useState(0)
  const [text, setText] = useState('')

  const bootText = 'INITIALIZING PORTFOLIO...'

  useEffect(() => {
    // Type out boot text
    let i = 0
    const typeTimer = setInterval(() => {
      if (i < bootText.length) {
        setText(bootText.slice(0, i + 1))
        i++
      } else {
        clearInterval(typeTimer)
      }
    }, 40)

    // Progress bar
    const progressTimer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(progressTimer)
          return 100
        }
        return p + Math.random() * 12
      })
    }, 80)

    // Hide after 1.8s
    const hideTimer = setTimeout(() => {
      setIsVisible(false)
    }, 1800)

    return () => {
      clearInterval(typeTimer)
      clearInterval(progressTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100000] flex items-center justify-center"
          style={{ background: 'hsl(220 13% 7%)' }}
        >
          <div className="w-full max-w-xs px-8">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center mb-8"
            >
              <div className="font-mono text-3xl font-bold mb-1">
                <span className="text-muted-foreground">{'<'}</span>
                <span className="gradient-text">LQL</span>
                <span className="text-muted-foreground">{' />'}</span>
              </div>
              <div className="font-mono text-xs text-muted-foreground/60">
                Le Quang Long
              </div>
            </motion.div>

            {/* Boot text */}
            <div className="font-mono text-xs text-cyan-400/60 mb-4 h-4">
              {text}
              <span className="animate-[cursorBlink_1s_step-end_infinite] text-cyan-400">|</span>
            </div>

            {/* Progress bar */}
            <div className="w-full h-0.5 bg-border rounded overflow-hidden">
              <motion.div
                className="h-full rounded"
                style={{
                  width: `${Math.min(progress, 100)}%`,
                  background: 'linear-gradient(90deg, #22d3ee, #34d399)',
                  transition: 'width 0.1s ease',
                }}
              />
            </div>

            <div className="mt-2 font-mono text-xs text-muted-foreground/40 text-right">
              {Math.min(Math.round(progress), 100)}%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
