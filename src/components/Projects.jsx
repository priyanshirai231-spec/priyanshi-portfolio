import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Award, Code2, Cpu, Github } from 'lucide-react'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolio'
import { ProjectVisual } from './ProjectVisuals'
import { SectionHeader } from './SectionHeader'

const THEME_MAP = {
  ai: {
    topBar: 'bg-[#4F46E5]',
    badge: 'border-[#4F46E5]/35 bg-[#EDE9FE] text-[#4338CA]',
    categoryChip: 'text-[#4F46E5]',
    impactBg: 'border-[#4F46E5]/25 bg-[#EEF2FF]/75',
    impactLabel: 'text-[#4338CA]',
    hoverShadow: 'hover:shadow-[6px_6px_0px_#4F46E5]',
    icon: Cpu,
  },
  fullstack: {
    topBar: 'bg-[#059669]',
    badge: 'border-[#059669]/35 bg-[#D1FAE5] text-[#065F46]',
    categoryChip: 'text-[#059669]',
    impactBg: 'border-[#059669]/25 bg-[#ECFDF5]/85',
    impactLabel: 'text-[#065F46]',
    hoverShadow: 'hover:shadow-[6px_6px_0px_#059669]',
    icon: Code2,
  },
}

function ProjectCard({ project, index }) {
  const theme = THEME_MAP[project.theme] ?? THEME_MAP.ai
  const ThemeIcon = theme.icon

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -4 }}
      transition={{
        type: 'spring',
        stiffness: 340,
        damping: 26,
        delay: index * 0.03,
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border-[1.5px] border-[#18181B] bg-[#FFFFFF] shadow-[4px_4px_0px_#18181B] transition-shadow duration-200 ${theme.hoverShadow} ${
        project.featured ? 'md:col-span-2' : ''
      }`}
    >
      {/* Vibrant top category accent bar */}
      <div className={`h-1.5 w-full ${theme.topBar}`} />

      {/* Bespoke visual preview mini-mockup */}
      <ProjectVisual projectId={project.id} />

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          {/* Top Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#6B7280]">
                /{project.index}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.03em] ${theme.badge}`}
              >
                {project.featured ? (
                  <Award className="h-3 w-3" />
                ) : (
                  <ThemeIcon className="h-3 w-3" />
                )}
                {project.badge}
              </span>
              <span className={`font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${theme.categoryChip}`}>
                {project.categoryLabel}
              </span>
            </div>

            <motion.a
              whileTap={{ scale: 0.95 }}
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-[#18181B] bg-[#FFFFFF] px-3 py-1.5 font-mono text-[11px] font-bold text-[#111827] shadow-[2px_2px_0px_#18181B] transition-all hover:bg-[#111827] hover:text-[#FFFFFF]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Code</span>
              <ArrowUpRight className="h-3 w-3" />
            </motion.a>
          </div>

          {/* Title & Subtitle */}
          <div className="mt-4">
            <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#111827]">
              {project.title}
            </h3>
            <p className={`mt-1 font-serif-editorial text-xl ${theme.categoryChip}`}>
              {project.subtitle}
            </p>
          </div>

          {/* Problem-to-Impact Details */}
          <div
            className={`mt-4 grid gap-4 ${
              project.featured ? 'lg:grid-cols-12' : 'grid-cols-1'
            }`}
          >
            <p
              className={`text-sm leading-[1.7] text-[#374151] ${
                project.featured ? 'lg:col-span-8' : ''
              }`}
            >
              {project.description}
            </p>

            <div
              className={`rounded-xl border p-4 ${theme.impactBg} ${
                project.featured ? 'lg:col-span-4 flex flex-col justify-center' : ''
              }`}
            >
              <span
                className={`font-mono text-[10px] font-bold uppercase tracking-[0.16em] ${theme.impactLabel}`}
              >
                Outcome / Impact
              </span>
              <p className="mt-1 text-[13px] font-semibold leading-relaxed text-[#111827]">
                {project.impact}
              </p>
            </div>
          </div>
        </div>

        {/* Footer: Tech Stack Pills */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-4">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#18181B]/20 bg-[#FAF8F5] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#111827]"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className={`font-mono text-[11px] font-semibold text-[#6B7280] transition-colors inline-flex items-center gap-1 ${
              project.theme === 'ai' ? 'hover:text-[#4F46E5]' : 'hover:text-[#059669]'
            }`}
          >
            <span>github.com/priyanshirai231-spec</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeCategory))

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-b border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          num="01"
          title="Featured Projects"
          serifWord="shipped builds"
          subtitle="Color-coded by domain — Indigo for Applied AI / ML pipelines and Emerald for scalable Full-Stack architecture."
        />

        {/* Tactile Filter Bar + Color Legend */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center rounded-xl border-[1.5px] border-[#18181B] bg-[#FFFFFF] p-1 shadow-[3px_3px_0px_#18181B]"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category
              const pillColor =
                category === 'AI / ML'
                  ? 'bg-[#4F46E5]'
                  : category === 'Full-Stack'
                    ? 'bg-[#059669]'
                    : 'bg-[#111827]'

              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-lg px-4 py-2 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected ? 'text-[#FFFFFF]' : 'text-[#374151] hover:text-[#111827]'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      className={`absolute inset-0 rounded-lg ${pillColor}`}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] font-semibold text-[#374151]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#4F46E5]" />
              AI / ML
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#059669]" />
              Full-Stack
            </span>
            <span className="text-[#6B7280]">
              · {filtered.length} of {PROJECTS.length}
            </span>
          </div>
        </div>

        {/* Bento Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
