'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { SectionWrapper } from '@/components/ui/SectionWrapper'

const TECH_STACK = [
  { name: 'HTML5', color: '#e34c26', icon: '⬡' },
  { name: 'CSS3', color: '#563d7c', icon: '⬡' },
  { name: 'JavaScript', color: '#f7df1e', icon: '⬡' },
  { name: 'TypeScript', color: '#3178c6', icon: '⬡' },
  { name: 'React', color: '#61dafb', icon: '⬡' },
  { name: 'Next.js', color: '#fff', icon: '⬡' },
  { name: 'Tailwind', color: '#38bdf8', icon: '⬡' },
  { name: 'Bootstrap', color: '#7952b3', icon: '⬡' },
  { name: 'Git', color: '#f05032', icon: '⬡' },
  { name: 'Figma', color: '#a259ff', icon: '⬡' },
  { name: 'VS Code', color: '#007acc', icon: '⬡' },
  { name: 'GitHub', color: '#fff', icon: '⬡' },
]

const CODE_SNIPPET = `// About me
const developer = {
  name: "Le Quang Long",
  location: "Vietnam 🇻🇳",
  role: "Frontend Developer",
  passions: [
    "clean code",
    "pixel-perfect UI",
    "performance",
    "learning",
  ],
  available: true,
};`

export function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <SectionWrapper
      id="about"
      label="01. about"
      title="Who I Am"
      subtitle="A developer who cares about both code quality and user experience."
    >
      <div ref={ref} className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left: bio */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I&apos;m a self-driven frontend developer from{' '}
              <span className="text-foreground font-medium">Vietnam</span>, passionate
              about building web experiences that are both functional and beautiful.
            </p>
            <p>
              I focus on writing{' '}
              <span className="text-cyan-400">clean, maintainable code</span> and
              crafting interfaces that feel intuitive and smooth. I&apos;m constantly
              learning new technologies and improving my craft.
            </p>
            <p>
              Currently leveling up in{' '}
              <span className="text-cyan-400">Advanced JavaScript</span>,{' '}
              <span className="text-cyan-400">UI/UX design principles</span>, and{' '}
              <span className="text-cyan-400">backend fundamentals</span> to become a
              more well-rounded developer.
            </p>
            <p>
              ⚡ Fun fact: I love turning ideas into real, interactive web experiences.
            </p>
          </div>

          {/* Contact info */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { label: 'Email', value: 'lequanglong2410@gmail.com', href: 'mailto:lequanglong2410@gmail.com' },
              { label: 'GitHub', value: 'LeQuangLong2410', href: 'https://github.com/LeQuangLong2410' },
              { label: 'LinkedIn', value: 'Quang Long Lê', href: 'https://www.linkedin.com/in/quang-long-lê-50b00a407/' },
              { label: 'Location', value: 'Vietnam 🇻🇳', href: null },
            ].map((item) => (
              <div key={item.label} className="glass rounded-lg p-3">
                <div className="section-label text-[10px] mb-1">{item.label}</div>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-xs text-foreground hover:text-cyan-400 transition-colors truncate block"
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className="text-xs text-foreground">{item.value}</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: code snippet + tech stack */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-8"
        >
          {/* Code snippet */}
          <div className="glass rounded-xl overflow-hidden border border-border">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-card/50">
              <div className="w-3 h-3 rounded-full bg-red-400/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
              <div className="w-3 h-3 rounded-full bg-green-400/70" />
              <span className="ml-3 font-mono text-xs text-muted-foreground">about.ts</span>
            </div>
            <pre className="p-5 font-mono text-xs leading-relaxed overflow-x-auto">
              <code>
                {CODE_SNIPPET.split('\n').map((line, i) => (
                  <div key={i} className="flex">
                    <span className="text-muted-foreground/30 w-5 text-right mr-4 select-none shrink-0">
                      {i + 1}
                    </span>
                    <span
                      className="text-muted-foreground"
                      dangerouslySetInnerHTML={{
                        __html: line
                          .replace(/(".*?")/g, '<span style="color:#34d399">$1</span>')
                          .replace(/\b(const|true)\b/g, '<span style="color:#22d3ee">$1</span>')
                          .replace(/(\/\/.*$)/g, '<span style="color:#6b7280">$1</span>')
                          .replace(/([a-z]+)(?=:)/g, '<span style="color:#93c5fd">$1</span>'),
                      }}
                    />
                  </div>
                ))}
              </code>
            </pre>
          </div>

          {/* Tech stack */}
          <div>
            <div className="section-label mb-4">Tech Stack</div>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.04 }}
                  className="tech-badge cursor-default"
                  style={{ borderColor: `${tech.color}30`, color: tech.color }}
                >
                  {tech.name}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
