import { motion } from 'framer-motion'

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -top-1/2 left-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14),transparent_65%)]"
        animate={{ scale: [1, 1.08, 1], rotate: [0, 8, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/4 -right-32 h-[80vmin] w-[80vmin] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.12),transparent_60%)]"
        animate={{ x: [0, -24, 0], y: [0, 18, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-32 -left-24 h-[70vmin] w-[70vmin] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.1),transparent_58%)]"
        animate={{ opacity: [0.45, 0.85, 0.45] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(5,8,22,0.85))]" />
    </div>
  )
}
