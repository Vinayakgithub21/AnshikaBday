import { motion } from 'framer-motion'

const petals = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: (i % 6) * 1.2,
  duration: 12 + (i % 5) * 2,
  size: 8 + (i % 4) * 3,
}))

export default function PetalField() {
  return (
    <div className="petal-field" aria-hidden="true">
      {petals.map((petal, i) => (
        <motion.span
          key={i}
          className="petal"
          style={{ left: petal.left, width: petal.size, height: petal.size * 1.45 }}
          initial={{ y: '110vh', rotate: 0, opacity: 0 }}
          animate={{ y: '-15vh', rotate: 360, opacity: [0, 0.7, 0.55, 0] }}
          transition={{ duration: petal.duration, delay: petal.delay, repeat: Infinity, ease: 'linear' }}
        />
      ))}
    </div>
  )
}