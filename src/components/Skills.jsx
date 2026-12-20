import { motion } from 'framer-motion'
import { BrainCircuit, Code, Database, Layout, Wrench } from 'lucide-react'
import { SKILL_GROUPS } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

const ICONS = {
  languages: Code,
  frontend: Layout,
  backend: Database,
  'ai-emerging': BrainCircuit,
  tools: Wrench,
}

const ACCENT_MAP = {
  indigo: {
    icon: 'bg-[#EDE9FE] text-[#4338CA]',
    pillHover: 'hover:border-[#4F46E5] hover:bg-[#EEF2FF] hover:text-[#4338CA]',
    shadow: 'hover:shadow-[5px_5px_0px_#4F46E5]',
  },
  emerald: {
    icon: 'bg-[#D1FAE5] text-[#065F46]',
    pillHover: 'hover:border-[#059669] hover:bg-[#ECFDF5] hover:text-[#065F46]',
    shadow: 'hover:shadow-[5px_5px_0px_#059669]',
  },
  amber: {
    icon: 'bg-[#FEF3C7] text-[#92400E]',
    pillHover: 'hover:border-[#D97706] hover:bg-[#FFFBEB] hover:text-[#92400E]',
    shadow: 'hover:shadow-[5px_5px_0px_#D97706]',
  },
}

export function Skills() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-b border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          num="04"
          title="Technical Skills"
          serifWord="& toolkit"
          subtitle="Core stack spanning full-stack web engineering, applied AI pipelines, explainable AI research, and modern deployment tooling."
        />

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICONS[group.id] ?? Code
            const accent = ACCENT_MAP[group.accent] ?? ACCENT_MAP.indigo
            const spanClass =
              group.id === 'languages' ? 'md:col-span-4' : 'md:col-span-2'

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -3 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-2xl border-[1.5px] border-[#18181B] bg-[#FFFFFF] p-6 shadow-[4px_4px_0px_#18181B] transition-shadow duration-200 ${accent.shadow} ${spanClass}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border-[1.5px] border-[#18181B] shadow-[2px_2px_0px_#18181B] ${accent.icon}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-base font-extrabold tracking-tight text-[#111827]">
                      {group.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#6B7280]">
                    {group.code}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border border-[#18181B]/20 bg-[#FAF8F5] px-3 py-1.5 font-mono text-[11.5px] font-semibold text-[#111827] transition-all cursor-default ${accent.pillHover}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
