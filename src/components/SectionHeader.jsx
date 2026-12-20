import { motion } from 'framer-motion'

export function SectionHeader({ num, title, serifWord, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 sm:mb-12"
    >
      <div className="flex items-center gap-4">
        <span className="inline-flex items-center justify-center rounded-md border-[1.5px] border-[#18181B] bg-[#FEF3C7] px-2 py-0.5 font-mono text-[11px] font-bold tracking-[0.14em] text-[#92400E] shadow-[2px_2px_0px_#18181B]">
          {num}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] whitespace-nowrap">
          {title}
          {serifWord ? (
            <span className="ml-2.5 font-serif-editorial text-[1.22em] font-normal text-[#4F46E5]">
              {serifWord}
            </span>
          ) : null}
        </h2>
        <div className="hidden sm:block h-px flex-1 bg-gradient-to-r from-[#18181B]/25 via-[#D1D5DB] to-transparent" />
      </div>
      {subtitle ? (
        <p className="mt-3 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-[#374151]">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  )
}
