import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownToLine, Menu, X } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/portfolio'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const sections = NAV_LINKS.map((link) => link.href.slice(1))
      let current = ''
      for (const id of sections) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= 160) current = id
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      style={{ backgroundColor: 'rgba(250, 248, 245, 0.88)' }}
      className={`fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b-[1.5px] border-[#18181B]/15 transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_8px_24px_-16px_rgba(17,24,39,0.18)] border-[#18181B]' : ''
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-syne text-sm font-extrabold tracking-tight text-[#111827]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border-[1.5px] border-[#18181B] bg-[#FEF3C7] font-mono text-[11px] font-bold text-[#111827] shadow-[2px_2px_0px_#18181B] transition-all group-hover:bg-[#4F46E5] group-hover:text-[#FFFFFF]">
            PR
          </span>
          <span className="tracking-[0.01em] text-[#111827]">{PROFILE.name}</span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.href.slice(1)
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'text-[#4F46E5]'
                      : 'text-[#374151] hover:text-[#111827]'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-[#4F46E5]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-3.5">
          <div className="flex items-center gap-2 rounded-full border border-[#059669]/35 bg-[#D1FAE5] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.04em] text-[#065F46]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#059669] status-dot-pulse" />
            <span>Open to internships</span>
          </div>
          <a
            href={PROFILE.resumeUrl}
            download="Priyanshi_Rai_Resume.pdf"
            className="neo-btn-light inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em]"
          >
            <span>Resume</span>
            <ArrowDownToLine className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex md:hidden items-center justify-center rounded-lg border-[1.5px] border-[#18181B] bg-[#FFFFFF] p-2 text-[#111827] shadow-[2px_2px_0px_#18181B]"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t-[1.5px] border-[#18181B] bg-[#FFFFFF]"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#374151] transition-colors hover:bg-[#EEF2FF] hover:text-[#4338CA]"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-3 border-t border-[#E5E7EB] pt-3">
                <div className="flex items-center gap-2 px-3 font-mono text-[11px] font-bold text-[#065F46]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#059669] status-dot-pulse" />
                  <span>{PROFILE.status}</span>
                </div>
                <a
                  href={PROFILE.resumeUrl}
                  download="Priyanshi_Rai_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="neo-btn-dark inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.12em]"
                >
                  <span>Download Resume</span>
                  <ArrowDownToLine className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
