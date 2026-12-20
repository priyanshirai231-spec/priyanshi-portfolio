import { motion } from 'framer-motion'
import { Award, Medal, Trophy } from 'lucide-react'
import { ACHIEVEMENTS } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

const ICONS = {
  'yuva-6': Trophy,
  'devfusion-2': Award,
  'vihaan-9': Medal,
}

const ACCENT_MAP = {
  indigo: {
    bar: 'bg-[#4F46E5]',
    iconBox: 'border-[#4F46E5]/30 bg-[#EDE9FE] text-[#4338CA]',
    metric: 'text-[#4F46E5]',
    hoverShadow: 'hover:shadow-[6px_6px_0px_#4F46E5]',
    tagBg: 'bg-[#EEF2FF] text-[#4338CA] border-[#4F46E5]/25',
  },
  emerald: {
    bar: 'bg-[#059669]',
    iconBox: 'border-[#059669]/30 bg-[#D1FAE5] text-[#065F46]',
    metric: 'text-[#059669]',
    hoverShadow: 'hover:shadow-[6px_6px_0px_#059669]',
    tagBg: 'bg-[#ECFDF5] text-[#065F46] border-[#059669]/25',
  },
  amber: {
    bar: 'bg-[#D97706]',
    iconBox: 'border-[#D97706]/35 bg-[#FEF3C7] text-[#92400E]',
    metric: 'text-[#B45309]',
    hoverShadow: 'hover:shadow-[6px_6px_0px_#D97706]',
    tagBg: 'bg-[#FFFBEB] text-[#92400E] border-[#F59E0B]/30',
  },
}

export function Achievements() {
  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 border-b border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          num="02"
          title="Hackathon Wins"
          serifWord="& recognition"
          subtitle="National recognitions earned by shipping working full-stack and AI products under tight engineering constraints."
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICONS[item.id] ?? Trophy
            const accent = ACCENT_MAP[item.accent] ?? ACCENT_MAP.indigo
            const colClass = item.featured
              ? 'md:col-span-12 lg:col-span-6'
              : 'md:col-span-6 lg:col-span-3'

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -4 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border-[1.5px] border-[#18181B] bg-[#FFFFFF] p-6 sm:p-7 shadow-[4px_4px_0px_#18181B] transition-shadow duration-200 ${accent.hoverShadow} ${colClass}`}
              >
                <div className={`absolute inset-x-0 top-0 h-1.5 ${accent.bar}`} />

                <div className="relative z-10 pt-1">
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-[#18181B] shadow-[2px_2px_0px_#18181B] ${accent.iconBox}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#6B7280]">
                      {item.rank}
                    </span>
                  </div>

                  <div className="mt-6">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                      {item.event}
                    </div>
                    <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#111827]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.68] text-[#374151]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-6 flex items-end justify-between gap-3 border-t border-[#E5E7EB] pt-4">
                  <div>
                    <div className={`font-syne text-lg font-extrabold tracking-tight ${accent.metric}`}>
                      {item.metric}
                    </div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                      {item.metricSub}
                    </div>
                  </div>
                  <span
                    className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold ${accent.tagBg}`}
                  >
                    {item.highlight}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
