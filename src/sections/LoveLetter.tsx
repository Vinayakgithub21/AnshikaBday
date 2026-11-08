import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { birthday } from '../data/birthday'

export default function LoveLetter() {
  const [opened, setOpened] = useState(false)
  return (
    <section className="letter-section section-dark" id="letter">
      <motion.div className="letter-wrap" initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.8 }}>
        <span className="section-kicker">A FEW WORDS FROM MY HEART</span>
        <h2>For you, <em>always.</em></h2>
        <button className={`envelope ${opened ? 'opened' : ''}`} onClick={() => setOpened(!opened)} aria-label={opened ? 'Close love letter' : 'Open love letter'}>
          <span className="envelope-flap" /><span className="envelope-paper"><Heart size={17} fill="currentColor" /></span><span className="wax-seal">A</span>
        </button>
        <p className="envelope-instruction">{opened ? 'Your letter is open ♡' : 'Tap the envelope to open your letter'}</p>
        {opened && (
          <motion.article className="letter-paper" initial={{ opacity: 0, height: 0, y: 20 }} animate={{ opacity: 1, height: 'auto', y: 0 }} transition={{ duration: 0.7 }}>
            <p className="letter-salutation">My dearest {birthday.nickname},</p>
            <p>Happy birthday, my love. I hope today reminds you of just how special you are. Since 2024, you have become part of so many of my favourite thoughts and memories, and I feel lucky that I get to call you mine.</p>
            <p>I love the big things about you, and the tiny things too — the little details you might not even notice, the way you laugh, and all the ways you make an ordinary day feel warmer.</p>
            <p>I cannot promise every day will be perfect, but I can promise that I will keep choosing you, cheering for you, and finding new reasons to fall for you. I hope this year brings you the kind of happiness you give to the people around you.</p>
            <p>Keep smiling, keep dreaming, and never forget how deeply you are loved.</p>
            <p className="letter-signoff">Yours, with all my love <Heart size={14} fill="currentColor" /></p>
          </motion.article>
        )}
      </motion.div>
    </section>
  )
}