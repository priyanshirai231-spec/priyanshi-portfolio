import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="border-t-[1.5px] border-[#18181B] bg-[#F3F0EA]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <a
              href="#top"
              className="font-syne text-base font-extrabold tracking-tight text-[#111827]"
            >
              {PROFILE.name}
              <span className="text-[#4F46E5]">.</span>
            </a>
            <p className="mt-1 font-serif-editorial text-lg text-[#374151]">
              Full-Stack &amp; Applied AI Developer · OIST Bhopal
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-5"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#374151] transition-colors hover:text-[#4F46E5]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border-[1.5px] border-[#18181B] bg-[#FFFFFF] text-[#111827] shadow-[2px_2px_0px_#18181B] transition-all hover:bg-[#111827] hover:text-[#FFFFFF]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border-[1.5px] border-[#18181B] bg-[#FFFFFF] text-[#111827] shadow-[2px_2px_0px_#18181B] transition-all hover:bg-[#4F46E5] hover:text-[#FFFFFF]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border-[1.5px] border-[#18181B] bg-[#FFFFFF] text-[#111827] shadow-[2px_2px_0px_#18181B] transition-all hover:bg-[#059669] hover:text-[#FFFFFF]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg border-[1.5px] border-[#18181B] bg-[#FEF3C7] text-[#111827] shadow-[2px_2px_0px_#18181B] transition-all hover:bg-[#111827] hover:text-[#FFFFFF]"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-[#18181B]/15 pt-6 font-mono text-[11px] font-medium text-[#6B7280]">
          <span>© 2026 Priyanshi Rai</span>
          <span>Built with React, Vite, Tailwind CSS &amp; Framer Motion</span>
        </div>
      </div>
    </footer>
  )
}
