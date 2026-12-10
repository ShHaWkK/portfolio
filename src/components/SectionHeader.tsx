import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface SectionHeaderProps {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  aside?: ReactNode
}

// Shared section heading: small eyebrow, large title, short intro.
// Same vocabulary as the "Services web" and "Réalisations" sections.
const SectionHeader = ({ eyebrow, title, intro, aside }: SectionHeaderProps) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    className="mb-14"
  >
    <p className="text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-3 font-medium">
      {eyebrow}
    </p>
    <div className="flex items-end justify-between gap-6 flex-wrap">
      <div>
        <h2
          className="font-inter font-black text-white leading-none tracking-tight"
          style={{ fontSize: 'clamp(32px, 5vw, 60px)' }}
        >
          {title}
        </h2>
        {intro && <p className="text-gray-500 mt-3 text-sm max-w-xl leading-relaxed">{intro}</p>}
      </div>
      {aside}
    </div>
  </motion.div>
)

export const sectionShell = 'relative px-8 md:px-14 py-20'
export const sectionDivider = (
  <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
)

export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay },
})

export default SectionHeader
