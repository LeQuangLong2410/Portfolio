'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { SectionWrapper } from '@/components/ui/SectionWrapper'

const SKILLS = {
  'Core Web': [
    { name: 'HTML5', level: 92 },
    { name: 'CSS3 & Sass', level: 88 },
    { name: 'JavaScript (ES6+)', level: 82 },
    { name: 'TypeScript', level: 65 },
  ],
  'Frameworks & Libraries': [
    { name: 'React.js', level: 75 },
    { name: 'Next.js', level: 65 },
    { name: 'TailwindCSS', level: 85 },
    { name: 'Bootstrap', level: 88 },
  ],
  'Tools & Workflow': [
    { name: 'Git & GitHub', level: 80 },
    { name: 'Figma / UI Design', level: 72 },
    { name: 'VS Code', level: 90 },
    { name: 'Responsive Design', level: 88 },
  ],
}

const TECH_ICONS = [
  { name: 'HTML', bg: '#e34c26', abbr: 'HTML' },
  { name: 'CSS', bg: '#2965f1', abbr: 'CSS' },
  { name: 'JS', bg: '#f7df1e', abbr: 'JS', dark: true },
  { name: 'TypeScript', bg: '#3178c6', abbr: 'TS' },
  { name: 'React', bg: '#61dafb', abbr: 'Rct', dark: true },
  { name: 'Next.js', bg: '#111', abbr: 'Nxt' },
  { name: 'Tailwind', bg: '#38bdf8', abbr: 'TW', dark: true },
  { name: 'Git', bg: '#f05032', abbr: 'Git' },
]

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 })

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-mono text-foreground">{name}</span>
        <span className="text-xs font-mono text-muted-foreground">{level}%</span>
      </div>
      <div className="h-1.5 bg-border rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full relative overflow-hidden"
          style={{
            background: 'linear-gradient(90deg, #22d3ee, #34d399)',
          }}
        >
          <div className="absolute inset-0 animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </motion.div>
      </div>
    </div>
  )
}

export function SkillsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <SectionWrapper
      id="skills"
      label="03. skills"
      title="My Toolkit"
      subtitle="Technologies I work with and the skills I've developed over time."
    >
      {/* Tech icon bubbles */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex flex-wrap gap-3 mb-16"
      >
        {TECH_ICONS.map((tech, i) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: i * 0.07, type: 'spring', stiffness: 200 }}
            whileHover={{ y: -4, scale: 1.1 }}
            className="w-12 h-12 rounded-xl flex items-center justify-center text-xs font-bold font-mono cursor-default shadow-lg"
            style={{
              background: tech.bg,
              color: tech.dark ? '#111' : '#fff',
            }}
            title={tech.name}
          >
            {tech.abbr}
          </motion.div>
        ))}
      </motion.div>

      {/* Skill bars by category */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {Object.entries(SKILLS).map(([category, skills], catIndex) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: catIndex * 0.1 }}
            className="glass rounded-xl p-6 border border-border"
          >
            <h3 className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-5">
              {category}
            </h3>
            <div className="space-y-5">
              {skills.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={catIndex * 0.1 + i * 0.1}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Soft skills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-12 glass rounded-xl p-6 border border-border"
      >
        <h3 className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-4">
          Soft Skills & Traits
        </h3>
        <div className="flex flex-wrap gap-3">
          {[
            'Fast Learner',
            'Attention to Detail',
            'Problem Solver',
            'Team Player',
            'Clean Code Advocate',
            'Curious',
            'Self-Motivated',
            'Communicative',
          ].map((trait) => (
            <span
              key={trait}
              className="px-3 py-1.5 text-xs font-mono text-muted-foreground border border-border rounded-full hover:border-cyan-400/40 hover:text-foreground transition-all duration-200 cursor-default"
            >
              {trait}
            </span>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
