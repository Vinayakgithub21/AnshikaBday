import { motion } from 'framer-motion'
import { ArrowDown, Heart } from 'lucide-react'
import PetalField from '../components/PetalField'

type Props = { onOpen: () => void }

export default function Welcome({ onOpen }: Props) {
  return (
    <section className="welcome section-dark" id="welcome">
      <div className="welcome-glow" />
      <PetalField />
      <div className="welcome-topline"><span>MADE WITH LOVE</span><Heart size={13} fill="currentColor" /><span>JUST FOR YOU</span></div>
      <motion.div
        className="welcome-content"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
      >
        <p className="eyebrow">A little something for someone extraordinary</p>
        <p className="script-intro">For my favourite person</p>
        <h1>Some days are<br /><em>made of magic.</em></h1>
        <p className="welcome-copy">And today, the world gets to celebrate the most beautiful reason for it.</p>
        <button className="primary-button" onClick={onOpen}>
          <span>Enter your little universe</span><Heart size={15} />
        </button>
        <span className="small-note">A birthday surprise for Anshi</span>
      </motion.div>
      <div className="welcome-bottom"><span>08 · 11 · 2026</span><span>SCROLL INTO THE STORY</span><ArrowDown size={15} /></div>
    </section>
  )
}