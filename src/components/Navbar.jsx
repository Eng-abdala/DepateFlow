import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { HiOutlineSparkles } from 'react-icons/hi2'

const links = [
  { to: '/', label: 'Home' },
  { to: '/formats', label: 'Formats' },
  { to: '/debate', label: 'Timer' },
  { to: '/remote', label: 'Remote' },
]

export function Navbar() {
  const loc = useLocation()

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/55 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/25 to-violet-500/25 ring-1 ring-white/15">
            <HiOutlineSparkles className="h-5 w-5 text-cyan-200" aria-hidden />
          </span>
          <div className="text-left leading-tight">
            <p className="text-sm font-semibold tracking-tight text-white">DebateFlow</p>
            <p className="hidden text-[11px] text-slate-400 sm:block">Smart debate timekeeping</p>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center justify-end gap-1 sm:gap-2" aria-label="Main">
          {links.map(({ to, label }) => {
            const active = loc.pathname === to
            return (
              <Link
                key={to}
                to={to}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? 'bg-white/12 text-white shadow-[0_0_24px_-8px_rgba(56,189,248,0.8)] ring-1 ring-cyan-400/35'
                    : 'text-slate-400 hover:bg-white/8 hover:text-white'
                }`}
              >
                {label}
              </Link>
            )
          })}
        </nav>
      </div>
    </motion.header>
  )
}
