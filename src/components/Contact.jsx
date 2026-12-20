import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

function CopyCard({ icon: Icon, label, value, href, accent = 'indigo' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = value
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const iconBg =
    accent === 'indigo'
      ? 'bg-[#EDE9FE] text-[#4338CA]'
      : accent === 'emerald'
        ? 'bg-[#D1FAE5] text-[#065F46]'
        : 'bg-[#FEF3C7] text-[#92400E]'

  return (
    <div className="neo-card flex items-center justify-between gap-4 rounded-xl p-4 sm:p-5">
      <div className="flex items-center gap-3.5 min-w-0">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-[#18181B] shadow-[2px_2px_0px_#18181B] ${iconBg}`}
        >
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#6B7280]">
            {label}
          </div>
          {href ? (
            <a
              href={href}
              className="mt-0.5 block truncate text-sm font-bold text-[#111827] hover:text-[#4F46E5] transition-colors"
            >
              {value}
            </a>
          ) : (
            <div className="mt-0.5 truncate text-sm font-bold text-[#111827]">
              {value}
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${label}`}
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border-[1.5px] px-2.5 py-1.5 font-mono text-[11px] font-bold transition-all cursor-pointer ${
          copied
            ? 'border-[#059669] bg-[#D1FAE5] text-[#065F46] shadow-[2px_2px_0px_#059669]'
            : 'border-[#18181B] bg-[#FAF8F5] text-[#111827] shadow-[2px_2px_0px_#18181B] hover:bg-[#EEF2FF]'
        }`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Copy</span>
          </>
        )}
      </button>
    </div>
  )
}

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (error) setError('')
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill out your name, email, and message.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Internship / Collaboration — ${form.name || 'Hello Priyanshi'}`
  )}&body=${encodeURIComponent(
    `Hi Priyanshi,\n\n${form.message}\n\n— ${form.name} (${form.email})`
  )}`

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          num="06"
          title="Let's Build Together"
          serifWord="say hello"
          subtitle="Open to Full-Stack & Applied AI Engineering internships, research collaborations, and ambitious product teams."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left: Direct Contact Details with One-Click Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-3.5"
          >
            <CopyCard
              icon={Mail}
              label="Email"
              value={PROFILE.email}
              href={`mailto:${PROFILE.email}`}
              accent="indigo"
            />
            <CopyCard
              icon={Phone}
              label="Phone"
              value={PROFILE.phone}
              href={PROFILE.phoneHref}
              accent="emerald"
            />
            <CopyCard
              icon={MapPin}
              label="Location"
              value={PROFILE.location}
              accent="amber"
            />

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="neo-btn-light flex items-center justify-between rounded-xl px-4 py-3.5 font-mono text-xs font-bold"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="h-4 w-4" />
                  GitHub
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="neo-btn-light flex items-center justify-between rounded-xl px-4 py-3.5 font-mono text-xs font-bold hover:!bg-[#EEF2FF] hover:!text-[#4338CA]"
              >
                <span className="inline-flex items-center gap-2">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>
          </motion.div>

          {/* Right: Interactive Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="neo-card-indigo relative overflow-hidden rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <h3 className="font-display text-lg font-extrabold tracking-tight text-[#111827]">
                  Send a message
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/30 bg-[#D1FAE5] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#065F46]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#059669] status-dot-pulse" />
                  Replies within 24h
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#374151]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border-[1.5px] border-[#18181B]/25 bg-[#FAF8F5] px-4 py-3 text-sm font-medium text-[#111827] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#4F46E5] focus:bg-[#FFFFFF]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#374151]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border-[1.5px] border-[#18181B]/25 bg-[#FAF8F5] px-4 py-3 text-sm font-medium text-[#111827] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#4F46E5] focus:bg-[#FFFFFF]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#374151]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the internship role, team, or project you're building..."
                  className="w-full resize-none rounded-xl border-[1.5px] border-[#18181B]/25 bg-[#FAF8F5] px-4 py-3 text-sm font-medium text-[#111827] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#4F46E5] focus:bg-[#FFFFFF]"
                />
              </div>

              {error ? (
                <p className="mt-3 font-mono text-xs font-semibold text-rose-600" role="alert">
                  {error}
                </p>
              ) : null}

              {submitted ? (
                <div
                  role="status"
                  className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border-[1.5px] border-[#059669] bg-[#D1FAE5] p-4"
                >
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-[#065F46]">
                    <Check className="h-4 w-4 shrink-0 text-[#059669]" />
                    <span>Message ready! Send it directly via your email client.</span>
                  </div>
                  <a
                    href={mailtoUrl}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border-[1.5px] border-[#18181B] bg-[#059669] px-3.5 py-2 font-mono text-[11px] font-bold text-[#FFFFFF] shadow-[2px_2px_0px_#18181B] transition-colors hover:bg-[#047857]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open Mail App</span>
                  </a>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="neo-btn-dark group inline-flex items-center gap-2 rounded-xl px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.08em] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  <span>Send Message</span>
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-[11px] font-semibold text-[#6B7280] transition-colors hover:text-[#4F46E5]"
                >
                  or email {PROFILE.email}
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
