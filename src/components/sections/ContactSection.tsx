'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { SectionWrapper } from '@/components/ui/SectionWrapper'

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    handle: '@LeQuangLong2410',
    href: 'https://github.com/LeQuangLong2410',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    handle: 'Le Quang Long',
    href: 'https://www.linkedin.com/in/quang-long-lê-50b00a407/',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: 'Email',
    handle: 'lequanglong2410@gmail.com',
    href: 'mailto:lequanglong2410@gmail.com',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
]

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

export function ContactSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState<keyof FormState | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    // Simulate submission
    setTimeout(() => setSubmitted(true), 400)
  }

  const inputClass = (field: keyof FormState) =>
    `w-full bg-card border rounded-lg px-4 py-3 font-mono text-sm outline-none transition-all duration-200 placeholder:text-muted-foreground/40 ${
      focused === field
        ? 'border-cyan-400/60 ring-1 ring-cyan-400/20 text-foreground'
        : 'border-border text-muted-foreground hover:border-border/80'
    }`

  return (
    <SectionWrapper
      id="contact"
      label="05. contact"
      title="Let's Work Together"
      subtitle="Have a project in mind or just want to say hi? My inbox is open."
    >
      <div ref={ref} className="grid md:grid-cols-5 gap-10">
        {/* Left: info + socials */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="md:col-span-2 space-y-8"
        >
          <div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I&apos;m currently open to new opportunities and collaborations. Whether
              you have a full-time role, a freelance project, or just want to
              connect — feel free to reach out!
            </p>

            <div className="glass rounded-xl p-4 border border-border font-mono text-xs space-y-1">
              <div className="text-muted-foreground/50">{`response time`}</div>
              <div>
                <span className="text-foreground">replyTime </span>
                <span className="text-muted-foreground">= </span>
                <span className="text-emerald-400">&apos;within 24–48hrs&apos;</span>
              </div>
              <div>
                <span className="text-foreground">status </span>
                <span className="text-muted-foreground">= </span>
                <span className="text-emerald-400">&apos;available&apos;</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 p-4 glass rounded-xl border border-border hover:border-cyan-400/30 group transition-all duration-300"
              >
                <div className="text-muted-foreground group-hover:text-cyan-400 transition-colors">
                  {link.icon}
                </div>
                <div>
                  <div className="text-xs font-mono text-muted-foreground">{link.name}</div>
                  <div className="text-sm font-mono text-foreground group-hover:text-cyan-400 transition-colors">
                    {link.handle}
                  </div>
                </div>
                <svg className="w-4 h-4 ml-auto text-muted-foreground/30 group-hover:text-cyan-400/60 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right: contact form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-3"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass rounded-xl border border-emerald-400/30 p-10 text-center h-full flex flex-col items-center justify-center gap-4"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-400/10 border border-emerald-400/30 flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold font-display">Message Sent!</h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                Thanks for reaching out. I&apos;ll get back to you as soon as possible.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                className="mt-2 font-mono text-xs text-cyan-400 hover:underline"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <div className="glass rounded-xl border border-border p-6 md:p-8 space-y-5">
              {/* Window chrome */}
              <div className="flex items-center gap-2 pb-4 border-b border-border">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">new_message</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs text-muted-foreground mb-2">name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                    placeholder="Your name"
                    className={inputClass('name')}
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-muted-foreground mb-2">email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                    placeholder="your@email.com"
                    className={inputClass('email')}
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-muted-foreground mb-2">subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  onFocus={() => setFocused('subject')}
                  onBlur={() => setFocused(null)}
                  placeholder="What's this about?"
                  className={inputClass('subject')}
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-muted-foreground mb-2">message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  rows={5}
                  placeholder="Tell me about your project or just say hi..."
                  className={`${inputClass('message')} resize-none`}
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={!form.name || !form.email || !form.message}
                className="btn-primary w-full justify-center disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                  Send Message
                </span>
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
