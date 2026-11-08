import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { memories } from '../data/birthday'

export default function Memories() {
  const [selected, setSelected] = useState<number | null>(null)
  return (
    <section className="memories section-light" id="memories">
      <div className="section-heading">
        <span className="section-kicker">A COLLECTION OF LITTLE FOREVERS</span>
        <h2>Our little <em>moments.</em></h2>
        <p>Some memories become favourites without even trying.</p>
      </div>
      <div className="memory-grid">
        {memories.map((memory, index) => (
          <motion.button
            className={`memory-card memory-${index + 1}`}
            key={memory.image}
            onClick={() => setSelected(index)}
            initial={{ opacity: 0, y: 35, rotate: index % 2 ? 3 : -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: index % 2 ? 3 : -3 }}
            whileHover={{ y: -9, rotate: 0, scale: 1.025 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: index * 0.12 }}
          >
            <span className="photo-frame">
              <img src={memory.image} alt={`Memory ${index + 1}`} onError={(e) => { e.currentTarget.style.display = 'none' }} />
              <span className="photo-placeholder"><span>YOUR PHOTO GOES HERE</span><span>♡</span></span>
            </span>
            <span className="memory-caption">{memory.caption}</span>
            <span className="memory-date">{memory.date}</span>
          </motion.button>
        ))}
      </div>
      <p className="gallery-note">Replace these placeholders with your favourite photos of the two of you.</p>
      <AnimatePresence>
        {selected !== null && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
            <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close photo"><X /></button>
            <motion.div className="lightbox-card" initial={{ scale: 0.88, y: 20 }} animate={{ scale: 1, y: 0 }} onClick={(e) => e.stopPropagation()}>
              <img src={memories[selected].image} alt={memories[selected].caption} />
              <p>{memories[selected].caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}