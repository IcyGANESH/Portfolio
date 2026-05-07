import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useAnimation, useInView } from 'framer-motion'

const achievementCards = [
  { icon: '🎯', value: 7000, suffix: '+', label: 'Teams Challenged' },
  { icon: '🏆', value: 6, suffix: '', label: 'Top Rank Position' },
  { icon: '🌍', value: 600, suffix: '', label: 'Global Participants' },
  { icon: '⚡', value: 100, suffix: '%', label: '% Passion' },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: 0.18 + index * 0.12,
      duration: 0.75,
      ease: 'easeOut',
    },
  }),
}

const particleVariants = {
  float: {
    y: [0, -16, 0],
    opacity: [0.8, 0.4, 0.8],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

const desktopPositions = [
  { top: '58%', left: '6%' },
  { top: '30%', left: '24%' },
  { top: '12%', left: '58%' },
  { top: '52%', left: '80%' },
]

const countLabels = ['7000+', '6', '600', '100%']

const AchievementTrailSection = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 })
  const controls = useAnimation()
  const [counts, setCounts] = useState([0, 0, 0, 0])

  const displayValues = useMemo(
    () => counts.map((count, index) => {
      if (index === 0) return `${count}+`
      if (index === 3) return `${count}%`
      return `${count}`
    }),
    [counts]
  )

  useEffect(() => {
    if (!isInView) return

    controls.start('visible')

    const targets = [7000, 6, 600, 100]
    let start = null

    const step = (timestamp) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / 1200, 1)
      const nextCounts = targets.map((value) => Math.round(value * progress))
      setCounts(nextCounts)
      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }

    requestAnimationFrame(step)
  }, [controls, isInView])

  return (
    <section ref={sectionRef} className="relative overflow-hidden px-4 py-24 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(252,211,77,0.12),transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.08),transparent_22%)] pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-midnight-900/90 to-transparent pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } }}
          className="mx-auto inline-flex items-center justify-center rounded-full border border-gold-300/20 bg-midnight-900/70 px-5 py-2 text-xs font-semibold tracking-[0.35em] text-gold-200 uppercase shadow-[0_0_40px_rgba(252,211,77,0.12)] backdrop-blur-xl"
        >
          INDIA INNOVATES 2026
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut', delay: 0.1 } } }}
          className="mt-6 text-4xl md:text-5xl font-display text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-parchment-100 to-gold-300 drop-shadow-[0_10px_40px_rgba(255,221,135,0.28)]"
        >
          Top 6 Finalist Among 7000+ Teams
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut', delay: 0.18 } } }}
          className="mx-auto mt-4 max-w-2xl text-base md:text-lg text-parchment-200/80"
        >
          Arcane AI Wizard Portfolio meets National Innovation Competition Showcase — a magical energy trail that elevates achievement storytelling.
        </motion.p>
      </div>

      <div className="relative mt-16 md:mt-20">
        <div className="absolute inset-0 hidden md:block">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.3, ease: 'easeOut' }}
            className="absolute left-5 top-24 h-20 w-20 rounded-full bg-gold-300/10 blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, ease: 'easeOut', delay: 0.2 }}
            className="absolute right-10 top-28 h-24 w-24 rounded-full bg-emerald-300/10 blur-3xl"
          />
        </div>

        <div className="relative z-10 mx-auto hidden h-[540px] max-w-[1200px] md:block">
          <motion.svg viewBox="0 0 1000 540" className="absolute inset-0 w-full h-full">
            <defs>
              <linearGradient id="trailGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#fcd777" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#b5f0d4" />
              </linearGradient>
            </defs>

            <motion.path
              d="M 70 460 C 180 380, 220 180, 420 140 S 780 100, 910 40"
              fill="none"
              stroke="rgba(252,211,119,0.18)"
              strokeWidth="18"
              strokeLinecap="round"
              animate={{ opacity: [0.22, 0.5, 0.22] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />

            <motion.path
              d="M 70 460 C 180 380, 220 180, 420 140 S 780 100, 910 40"
              fill="none"
              stroke="url(#trailGlow)"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
            />

            <motion.circle
              cx="70"
              cy="460"
              r="10"
              fill="#fcd777"
              animate={particleVariants.float}
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="220"
              cy="300"
              r="8"
              fill="#fcd777"
              animate={particleVariants.float}
              transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            />
            <motion.circle
              cx="420"
              cy="140"
              r="7"
              fill="#fcd777"
              animate={particleVariants.float}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
            />
            <motion.circle
              cx="650"
              cy="100"
              r="9"
              fill="#f7f4df"
              animate={particleVariants.float}
              transition={{ duration: 6.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            />
            <motion.circle
              cx="910"
              cy="40"
              r="12"
              fill="#fcd777"
              animate={particleVariants.float}
              transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            />
          </motion.svg>

          {desktopPositions.map((pos, index) => (
            <motion.div
              key={achievementCards[index].label}
              custom={index}
              initial="hidden"
              animate={controls}
              variants={cardVariants}
              whileHover={{ y: -12, scale: 1.02, boxShadow: '0 32px 80px rgba(252,211,119,0.16)' }}
              className="absolute w-[280px] max-w-xs rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-6 text-left shadow-[0_24px_60px_rgba(0,0,0,0.18)] transition-all duration-300"
              style={{ top: pos.top, left: pos.left, transform: 'translate(-50%, -50%)' }}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-gold-300/25 bg-gold-400/10 text-3xl shadow-[0_0_30px_rgba(252,211,119,0.18)]">
                {achievementCards[index].icon}
              </div>
              <div className="mt-5">
                <p className="text-5xl font-bold tracking-tight text-gold-100">
                  {displayValues[index]}
                </p>
                <p className="mt-3 text-sm uppercase tracking-[0.2em] text-parchment-200/80">
                  {achievementCards[index].label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 grid gap-6 md:hidden">
          <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-midnight-900/60 via-midnight-900/30 to-transparent shadow-[0_0_120px_rgba(68,104,172,0.18)] pointer-events-none" />
          {achievementCards.map((card, index) => (
            <motion.div
              key={card.label}
              custom={index}
              initial="hidden"
              animate={controls}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.01, boxShadow: '0 28px 70px rgba(252,211,119,0.14)' }}
              className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 px-5 py-6 backdrop-blur-2xl shadow-[0_18px_40px_rgba(0,0,0,0.18)]"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl border border-gold-300/25 bg-gold-400/10 text-2xl shadow-[0_0_30px_rgba(252,211,119,0.16)]">
                  {card.icon}
                </div>
                <div>
                  <p className="text-4xl font-bold tracking-tight text-gold-100">{displayValues[index]}</p>
                  <p className="mt-1 text-sm uppercase tracking-[0.18em] text-parchment-200/80">{card.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AchievementTrailSection
