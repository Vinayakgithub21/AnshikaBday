import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { birthday } from '../data/birthday'

export default function BirthdayReveal() {
  return (
    <section className="birthday-reveal section-light" id="birthday">
      <div className="reveal-orbit orbit-one" /><div className="reveal-orbit orbit-two" />
      <motion.div className="reveal-content" initial={{ opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 1 }}>
        <span className="section-kicker"><Sparkles size={14} /> THE DAY IS YOURS <Sparkles size={14} /></span>
        <p className="script-name">Anshi,</p>
        <h2>Happy Birthday,<br /><em>{birthday.name}.</em></h2>
        <p className="reveal-copy">If I could wrap up all the happiness in the world and give it to one person, it would be you. Today, I hope you feel as loved and cherished as you truly are.</p>
        <div className="date-stamp"><span>08</span><span className="date-line" /><span>NOVEMBER<br />2026</span></div>
        <Heart className="reveal-heart" size={20} fill="currentColor" />
      </motion.div>
    </section>
  )
}