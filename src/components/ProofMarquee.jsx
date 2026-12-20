import { MARQUEE_ITEMS } from '../data/portfolio'

const TONE_CLASSES = {
  amber: 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/40',
  indigo: 'bg-[#EDE9FE] text-[#4338CA] border-[#6366F1]/35',
  emerald: 'bg-[#D1FAE5] text-[#065F46] border-[#10B981]/35',
}

export function ProofMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <section
      aria-label="Proof of work highlights"
      className="relative overflow-hidden border-b-[1.5px] border-[#18181B] bg-[#FFFFFF] py-3.5"
    >
      <div className="marquee-wrapper overflow-hidden">
        <div className="marquee-track items-center gap-3 pr-3">
          {repeated.map((item, idx) => (
            <div
              key={`${item.text}-${idx}`}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11.5px] font-semibold tracking-[0.01em] whitespace-nowrap shadow-[2px_2px_0px_#18181B] ${
                TONE_CLASSES[item.tone] ?? TONE_CLASSES.indigo
              }`}
            >
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
