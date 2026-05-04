'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { SectionWrapper } from '@/components/ui/SectionWrapper'

const TIMELINE = [
  {
    period: '2024 – Present',
    title: 'Frontend Developer (Personal Projects)',
    company: 'Self-Employed / Freelance',
    location: 'Vietnam',
    description: [
      'Built multiple real-world web projects using HTML, CSS, JavaScript, and modern frameworks.',
      'Developed a car dealer platform with dynamic inventory, search filters, and fully responsive design.',
      'Continuously improving proficiency in React, Next.js, TypeScript, and TailwindCSS.',
      'Practicing clean architecture, component reusability, and performance optimization.',
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'TailwindCSS', 'JavaScript'],
    current: true,
  },
  {
    period: '2023 – 2024',
    title: 'UI/UX & Frontend Learning',
    company: 'Self-Study & Online Courses',
    location: 'Vietnam',
    description: [
      'Mastered HTML5 semantics, modern CSS (Flexbox, Grid, animations), and JavaScript ES6+.',
      'Completed courses on responsive web design and mobile-first development principles.',
      'Learned UI/UX fundamentals, wireframing, and design systems using Figma.',
      'Built interactive projects to reinforce frontend concepts hands-on.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Figma'],
    current: false,
  },
  {
    period: '2022 – 2023',
    title: 'Introduction to Programming',
    company: 'University / Self-Study',
    location: 'Vietnam',
    description: [
      'Started programming journey with web fundamentals: HTML and CSS.',
      'Built first static websites and explored how the web works under the hood.',
      'Discovered a passion for frontend development and visual design.',
    ],
    tech: ['HTML', 'CSS', 'Basic JavaScript'],
    current: false,
  },
]

function TimelineItem({ item, index }: { item: typeof TIMELINE[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })
  const isLeft = index % 2 === 0

  return (
    <div ref={ref} className="relative flex gap-6 md:gap-0 md:items-center">
      {/* Desktop: alternating layout */}
      <div className={`hidden md:flex flex-col flex-1 ${isLeft ? 'items-end pr-12' : 'items-start pl-12 order-1'}`}>
        <motion.div
          initial={{ opacity: 0, x: isLeft ? 30 : -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-xl p-6 border border-border max-w-md group hover:border-cyan-400/30 transition-all duration-300"
        >
          <div className="flex items-center gap-2 mb-1">
            {item.current && (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Current
              </span>
            )}
          </div>
          <h3 className="font-semibold font-display text-base mb-1 group-hover:text-cyan-400 transition-colors">
            {item.title}
          </h3>
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono mb-3">
            <span>{item.company}</span>
            <span>·</span>
            <span>{item.location}</span>
          </div>
          <ul className="space-y-1.5 mb-4">
            {item.description.map((desc, i) => (
              <li key={i} className="text-sm text-muted-foreground flex gap-2">
                <span className="text-cyan-400/60 shrink-0 mt-0.5">▸</span>
                {desc}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-1.5">
            {item.tech.map((t) => (
              <span key={t} className="tech-badge">{t}</span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Center dot */}
      <div className="hidden md:flex flex-col items-center relative z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className={`w-4 h-4 rounded-full border-2 ${item.current ? 'bg-cyan-400 border-cyan-400' : 'bg-background border-cyan-400/50'}`}
        />
      </div>

      {/* Period label */}
      <div className={`hidden md:flex flex-1 ${isLeft ? 'items-start pl-12 order-1' : 'items-end pr-12'}`}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4 }}
          className="font-mono text-xs text-muted-foreground pt-3"
        >
          {item.period}
        </motion.div>
      </div>

      {/* Mobile layout */}
      <div className="md:hidden flex gap-4 flex-1">
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            className={`w-3 h-3 rounded-full border-2 mt-1.5 shrink-0 ${item.current ? 'bg-cyan-400 border-cyan-400' : 'bg-background border-cyan-400/50'}`}
          />
          <div className="w-px flex-1 bg-cyan-400/20 mt-2" />
        </div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="glass rounded-xl p-5 border border-border flex-1 mb-6"
        >
          <div className="font-mono text-xs text-muted-foreground mb-2">{item.period}</div>
          {item.current && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Current
            </span>
          )}
          <h3 className="font-semibold font-display text-sm mb-1">{item.title}</h3>
          <div className="text-xs text-muted-foreground font-mono mb-3">{item.company}</div>
          <ul className="space-y-1 mb-3">
            {item.description.slice(0, 2).map((desc, i) => (
              <li key={i} className="text-xs text-muted-foreground flex gap-2">
                <span className="text-cyan-400/60 shrink-0">▸</span>
                {desc}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-1">
            {item.tech.slice(0, 3).map((t) => (
              <span key={t} className="tech-badge text-[10px]">{t}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export function ExperienceSection() {
  return (
    <SectionWrapper
      id="experience"
      label="04. experience"
      title="My Journey"
      subtitle="The path that brought me here — always learning, always building."
    >
      {/* Vertical line */}
      <div className="relative">
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 timeline-line" />

        <div className="space-y-8 md:space-y-16">
          {TIMELINE.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
