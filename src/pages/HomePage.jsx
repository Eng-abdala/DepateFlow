import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  HiBolt,
  HiPresentationChartBar,
  HiSpeakerWave,
  HiSquares2X2,
} from 'react-icons/hi2'
import { AnimatedBackground } from '../components/AnimatedBackground'

const features = [
  {
    title: 'Automatic bells & POI cues',
    desc: 'Protected opening and closing minutes with crystal-clear POI windows for standard speeches.',
    icon: HiBolt,
  },
  {
    title: 'Projection-ready fullscreen',
    desc: 'Huge timer, elegant motion, and distraction-free presentation mode for auditoriums.',
    icon: HiPresentationChartBar,
  },
  {
    title: 'Formats built-in',
    desc: 'BP, Asian Parliamentary, Public Forum, plus Custom mode for your circuit rules.',
    icon: HiSquares2X2,
  },
  {
    title: 'Voice & audio',
    desc: 'Bell synthesis plus optional speech announcements so everyone hears the phase change.',
    icon: HiSpeakerWave,
  },
]

export function HomePage() {
  return (
    <>
      <AnimatedBackground />
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pt-24">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <motion.p
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-cyan-200/90 backdrop-blur-md"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.08 }}
          >
            Conference-ready 
          </motion.p>
          <h1 className="mt-8 text-balance text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl">
            DebateFlow
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-slate-400 sm:text-xl">
            The smart debate timekeeping system for societies, tournaments, and classrooms — precise bells,
            POI phases, fullscreen visuals, and buttery animations.
          </p>
          <motion.div
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Link
              to="/formats"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-cyan-500/25 ring-1 ring-white/20 transition hover:brightness-110"
            >
              Start a session
            </Link>
            <Link
              to="/formats"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/8 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-md hover:bg-white/12"
            >
              Browse formats
            </Link>
          </motion.div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="mt-24 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i + 0.2 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/10 bg-slate-950/45 p-5 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.85)] backdrop-blur-xl"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 ring-1 ring-white/15">
                <f.icon className="h-6 w-6 text-cyan-200" aria-hidden />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.desc}</p>
            </motion.article>
          ))}
        </motion.section>
      </div>
    </>
  )
}
