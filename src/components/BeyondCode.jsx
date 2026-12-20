import { motion } from 'framer-motion'
import { BEYOND_CODE } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

const TONE_STYLES = {
  amber: {
    bar: 'bg-[#F59E0B]',
    pill: 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/40',
    shadow: 'hover:shadow-[5px_5px_0px_#D97706]',
  },
  indigo: {
    bar: 'bg-[#4F46E5]',
    pill: 'bg-[#EDE9FE] text-[#4338CA] border-[#4F46E5]/35',
    shadow: 'hover:shadow-[5px_5px_0px_#4F46E5]',
  },
  emerald: {
    bar: 'bg-[#059669]',
    pill: 'bg-[#D1FAE5] text-[#065F46] border-[#059669]/35',
    shadow: 'hover:shadow-[5px_5px_0px_#059669]',
  },
}

export function BeyondCode() {
  return (
    <section
      id="beyond"
      className="py-16 sm:py-20 border-b border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          num="05"
          title="Beyond the Terminal"
          serifWord="human side"
          subtitle="Clear engineering starts with clear communication, curiosity, and range outside the IDE."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BEYOND_CODE.map((item, idx) => {
            const styles = TONE_STYLES[item.tone] ?? TONE_STYLES.indigo
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className={`relative overflow-hidden rounded-2xl border-[1.5px] border-[#18181B] bg-[#FFFFFF] p-6 shadow-[4px_4px_0px_#18181B] transition-shadow duration-200 ${styles.shadow}`}
              >
                <div className={`absolute inset-x-0 top-0 h-1.5 ${styles.bar}`} />
                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-2xl" role="img" aria-label={item.title}>
                    {item.emoji}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${styles.pill}`}
                  >
                    {item.label}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-serif-editorial text-xl text-[#4F46E5]">
                  built on {item.serifAccent}.
                </p>
                <p className="mt-3 text-sm leading-[1.68] text-[#374151]">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
