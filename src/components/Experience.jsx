import { motion } from 'framer-motion'
import { Briefcase, Code2, GitPullRequest } from 'lucide-react'
import { EXPERIENCES } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

const ICONS = {
  gssoc: GitPullRequest,
  'gdg-oist': Briefcase,
  'ieee-acm': Code2,
}

const TONE_MAP = {
  indigo: {
    node: 'bg-[#EDE9FE] text-[#4338CA]',
    category: 'text-[#4F46E5]',
    dot: 'bg-[#4F46E5]',
    hoverShadow: 'hover:shadow-[5px_5px_0px_#4F46E5]',
  },
  amber: {
    node: 'bg-[#FEF3C7] text-[#92400E]',
    category: 'text-[#B45309]',
    dot: 'bg-[#D97706]',
    hoverShadow: 'hover:shadow-[5px_5px_0px_#D97706]',
  },
  emerald: {
    node: 'bg-[#D1FAE5] text-[#065F46]',
    category: 'text-[#059669]',
    dot: 'bg-[#059669]',
    hoverShadow: 'hover:shadow-[5px_5px_0px_#059669]',
  },
}

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 border-b border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          num="03"
          title="Experience & Leadership"
          serifWord="in public"
          subtitle="Shipping pull requests in open source, organizing technical workshops, and authoring algorithmic contest problems."
        />

        <div className="relative pl-8 sm:pl-11">
          {/* Crisp editorial timeline rail */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-[#18181B]/20"
          />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, idx) => {
              const Icon = ICONS[exp.id] ?? Briefcase
              const tone = TONE_MAP[exp.tone] ?? TONE_MAP.indigo
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -12, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                >
                  {/* Tactile timeline node */}
                  <div
                    aria-hidden="true"
                    className={`absolute -left-8 sm:-left-11 top-6 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full border-[1.5px] border-[#18181B] shadow-[2px_2px_0px_#18181B] ${tone.node}`}
                  >
                    <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </div>

                  <article
                    className={`rounded-2xl border-[1.5px] border-[#18181B] bg-[#FFFFFF] p-6 sm:p-7 shadow-[4px_4px_0px_#18181B] transition-all duration-200 hover:-translate-y-0.5 ${tone.hoverShadow}`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span
                          className={`font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${tone.category}`}
                        >
                          {exp.category}
                        </span>
                        <h3 className="mt-1 font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#111827]">
                          {exp.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-[#374151]">
                          {exp.org}
                        </p>
                      </div>

                      <span className="rounded-full border border-[#18181B]/25 bg-[#FAF8F5] px-3 py-1 font-mono text-[11px] font-semibold text-[#111827]">
                        {exp.period}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-[1.7] text-[#374151]">
                      {exp.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {exp.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#374151]"
                        >
                          <span
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${tone.dot}`}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E5E7EB] pt-4">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#18181B]/20 bg-[#FAF8F5] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#111827]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
