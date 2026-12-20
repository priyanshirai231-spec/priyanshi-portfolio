import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

function TypingFocusTicker() {
  const items = PROFILE.rotatingRoles
  const [index, setIndex] = useState(0)
  const [displayText, setDisplayText] = useState(items[0])
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const full = items[index]
    let timeout

    if (!isDeleting && displayText === full) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setIndex((prev) => (prev + 1) % items.length)
    } else {
      timeout = setTimeout(
        () => {
          setDisplayText(
            isDeleting
              ? full.slice(0, displayText.length - 1)
              : full.slice(0, displayText.length + 1)
          )
        },
        isDeleting ? 28 : 48
      )
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, index, items])

  const handleSkip = () => {
    const next = (index + 1) % items.length
    setIsDeleting(false)
    setIndex(next)
    setDisplayText(items[next])
  }

  return (
    <button
      type="button"
      onClick={handleSkip}
      title="Click to cycle focus"
      className="mt-4 inline-flex items-center gap-2.5 rounded-lg border-[1.5px] border-[#18181B] bg-[#FFFFFF] px-3.5 py-2 font-mono text-xs font-semibold text-[#111827] shadow-[3px_3px_0px_#18181B] transition-all hover:bg-[#EEF2FF] hover:-translate-y-0.5 cursor-pointer"
    >
      <span className="text-[#4F46E5]">&gt;_</span>
      <span className="min-w-[20ch] sm:min-w-[26ch] text-left">
        {displayText}
        <span className="typing-caret ml-0.5 inline-block h-3.5 w-[2px] translate-y-[2px] bg-[#4F46E5]" />
      </span>
    </button>
  )
}

function BuilderCard() {
  const [tab, setTab] = useState('overview')
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = PROFILE.email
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

  const buildingTone = {
    indigo: 'bg-[#EDE9FE] text-[#4338CA] border-[#4F46E5]/30',
    emerald: 'bg-[#D1FAE5] text-[#065F46] border-[#059669]/30',
    amber: 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/40',
  }

  return (
    <div className="neo-card-indigo relative overflow-hidden rounded-2xl">
      {/* Top interactive tab bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#18181B] bg-[#FDFBF7] px-4 py-3">
        <div
          role="tablist"
          aria-label="Builder card view"
          className="inline-flex items-center rounded-lg border border-[#18181B]/20 bg-[#F3F0EA] p-0.5"
        >
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'building', label: 'Currently Building' },
          ].map((item) => {
            const active = tab === item.id
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`relative rounded-md px-3 py-1 font-mono text-[10.5px] font-semibold transition-colors cursor-pointer ${
                  active ? 'text-[#FFFFFF]' : 'text-[#374151] hover:text-[#111827]'
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="builder-card-tab"
                    className="absolute inset-0 rounded-md bg-[#111827]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-[#18181B] bg-[#FEF3C7]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[#18181B] bg-[#D1FAE5]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[#18181B] bg-[#4F46E5]" />
        </div>
      </div>

      {/* Tab content */}
      <div className="min-h-[348px] bg-[#FFFFFF]">
        <AnimatePresence mode="wait">
          {tab === 'overview' ? (
            <motion.dl
              key="overview"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="divide-y divide-[#E5E7EB]"
            >
              {PROFILE.dossier.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[98px_1fr] sm:grid-cols-[108px_1fr] items-center gap-3 px-5 py-3.5 transition-colors hover:bg-[#FAF8F5]"
                >
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#6B7280]">
                    {row.label}
                  </dt>
                  <dd className="text-[13px] font-semibold leading-snug text-[#111827] break-words">
                    {row.copyable ? (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={`mailto:${row.value}`}
                          className="text-[#4F46E5] hover:underline underline-offset-4 break-all"
                        >
                          {row.value}
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className={`inline-flex shrink-0 items-center gap-1 rounded-md border-[1.5px] px-2 py-1 font-mono text-[10px] font-bold transition-all cursor-pointer ${
                            copied
                              ? 'border-[#059669] bg-[#D1FAE5] text-[#065F46] shadow-[2px_2px_0px_#059669]'
                              : 'border-[#18181B] bg-[#FAF8F5] text-[#111827] shadow-[2px_2px_0px_#18181B] hover:bg-[#EEF2FF]'
                          }`}
                        >
                          {copied ? (
                            <>
                              <Check className="h-3 w-3" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy Email</span>
                            </>
                          )}
                        </button>
                      </div>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </motion.dl>
          ) : (
            <motion.div
              key="building"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-3 p-5"
            >
              <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#4F46E5]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Live Sprint · 2026</span>
              </div>

              {PROFILE.currentlyBuilding.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border-[1.5px] border-[#18181B] bg-[#FDFBF7] p-3.5 shadow-[2px_2px_0px_#18181B]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] ${
                        buildingTone[item.tone] ?? buildingTone.indigo
                      }`}
                    >
                      {item.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#059669]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#059669] animate-pulse" />
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-sm font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#374151]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20 border-b-[1.5px] border-[#18181B]"
    >
      {/* Rich layered warm radial glow: indigo (#EEF2FF) + soft amber (#FEF3C7) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div
          className="absolute -top-24 -left-24 h-[460px] w-[520px] rounded-full blur-3xl opacity-90"
          style={{
            background: 'radial-gradient(circle, #EEF2FF 0%, rgba(238,242,255,0) 70%)',
          }}
        />
        <div
          className="absolute -top-12 right-0 h-[440px] w-[540px] rounded-full blur-3xl opacity-95"
          style={{
            background: 'radial-gradient(circle, #FEF3C7 0%, rgba(254,243,199,0) 72%)',
          }}
        />
        <div
          className="absolute bottom-0 left-1/3 h-[280px] w-[420px] rounded-full blur-3xl opacity-70"
          style={{
            background: 'radial-gradient(circle, #EDE9FE 0%, rgba(237,233,254,0) 72%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left editorial column */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="lg:col-span-7"
          >
            {/* Status Badge */}
            <motion.div variants={fadeUp} className="mb-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#18181B] bg-[#D1FAE5] px-3.5 py-1 font-mono text-[11px] font-bold text-[#065F46] shadow-[2px_2px_0px_#18181B]">
                <span className="h-2 w-2 rounded-full bg-[#059669] status-dot-pulse" />
                <span>{PROFILE.status}</span>
              </div>
              <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#6B7280]">
                {PROFILE.eyebrow}
              </span>
            </motion.div>

            {/* Bold Syne display name */}
            <motion.h1
              variants={fadeUp}
              className="font-syne text-5xl sm:text-6xl lg:text-[72px] font-extrabold leading-[0.94] tracking-[-0.04em] text-[#111827]"
            >
              {PROFILE.displayFirst}
              <br />
              <span>{PROFILE.displayLast}</span>
              <span className="text-[#4F46E5]">.</span>
            </motion.h1>

            {/* Editorial italic serif role headline */}
            <motion.p
              variants={fadeUp}
              className="mt-4 font-serif-editorial text-3xl sm:text-4xl leading-tight text-[#4F46E5]"
            >
              {PROFILE.role}
            </motion.p>

            {/* Live typing / rotating focus ticker */}
            <motion.div variants={fadeUp}>
              <TypingFocusTicker />
            </motion.div>

            {/* Sub-headline with Instrument Serif italic accent */}
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-[15px] sm:text-base leading-[1.72] text-[#374151]"
            >
              {PROFILE.subHeadlinePrefix}
              <span className="font-serif-editorial text-[1.28em] text-[#111827] underline decoration-[#4F46E5]/55 decoration-2 underline-offset-4">
                {PROFILE.subHeadlineAccent}
              </span>
              {PROFILE.subHeadlineSuffix}
            </motion.p>

            {/* Focus Pillars */}
            <motion.div
              variants={fadeUp}
              className="mt-6 flex flex-wrap items-center gap-2"
            >
              {PROFILE.focusPillars.map((pillar, i) => {
                const pillTone =
                  i % 2 === 0
                    ? 'hover:bg-[#EEF2FF] hover:text-[#4338CA] hover:border-[#4F46E5]'
                    : 'hover:bg-[#D1FAE5] hover:text-[#065F46] hover:border-[#059669]'
                return (
                  <span
                    key={pillar}
                    className={`inline-flex items-center gap-1.5 rounded-full border border-[#18181B]/25 bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-semibold text-[#111827] transition-colors ${pillTone}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        i % 2 === 0 ? 'bg-[#4F46E5]' : 'bg-[#059669]'
                      }`}
                    />
                    {pillar}
                  </span>
                )
              })}
            </motion.div>

            {/* Tactile Neo-Brutalist Primary CTAs */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href={PROFILE.resumeUrl}
                download="Priyanshi_Rai_Resume.pdf"
                className="neo-btn-dark group inline-flex items-center gap-2 rounded-xl px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.08em]"
              >
                <ArrowDownToLine className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="neo-btn-light group inline-flex items-center gap-2 rounded-xl px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.08em]"
              >
                <Send className="h-3.5 w-3.5 text-[#4F46E5] transition-transform group-hover:translate-x-0.5" />
                <span>Get in Touch</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#18181B]/25 bg-[#FFFFFF] px-3.5 py-2 font-mono text-[11px] font-semibold text-[#111827] transition-all hover:border-[#18181B] hover:bg-[#111827] hover:text-[#FFFFFF]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#18181B]/25 bg-[#FFFFFF] px-3.5 py-2 font-mono text-[11px] font-semibold text-[#111827] transition-all hover:border-[#4F46E5] hover:bg-[#EEF2FF] hover:text-[#4338CA]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-[#18181B]/25 bg-[#FFFFFF] px-3.5 py-2 font-mono text-[11px] font-semibold text-[#111827] transition-all hover:border-[#059669] hover:bg-[#D1FAE5] hover:text-[#065F46]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right interactive Builder Card */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <BuilderCard />
          </motion.aside>
        </div>

        {/* Bottom Stats Bento Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-2xl border-[1.5px] border-[#18181B] bg-[#FFFFFF] shadow-[4px_4px_0px_#18181B] divide-y lg:divide-y-0 divide-x divide-[#18181B]/15"
        >
          {PROFILE.stats.map((stat) => {
            const hoverBg =
              stat.tone === 'indigo'
                ? 'hover:bg-[#EEF2FF]'
                : stat.tone === 'emerald'
                  ? 'hover:bg-[#D1FAE5]/70'
                  : 'hover:bg-[#FEF3C7]/80'
            const valColor =
              stat.tone === 'indigo'
                ? 'group-hover:text-[#4F46E5]'
                : stat.tone === 'emerald'
                  ? 'group-hover:text-[#059669]'
                  : 'group-hover:text-[#B45309]'

            return (
              <div
                key={stat.label}
                className={`group p-5 sm:p-6 transition-colors ${hoverBg}`}
              >
                <div
                  className={`font-syne text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] transition-colors ${valColor}`}
                >
                  {stat.value}
                </div>
                <div className="mt-1.5 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                  {stat.label}
                </div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
