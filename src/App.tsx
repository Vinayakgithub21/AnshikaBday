import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Menu, X } from 'lucide-react'
import Welcome from './sections/Welcome'
import BirthdayReveal from './sections/BirthdayReveal'
import Memories from './sections/Memories'
import LoveLetter from './sections/LoveLetter'
import MusicPlayer from './components/MusicPlayer'
import ScrollProgress from './components/ScrollProgress'

export default function App() {
  const [entered, setEntered] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  function enterExperience() {
    setEntered(true)
    document.getElementById('birthday')?.scrollIntoView({ behavior: 'smooth' })
  }

  const links = [{ label: 'Birthday', href: '#birthday' }, { label: 'Memories', href: '#memories' }, { label: 'A letter', href: '#letter' }]

  return (
    <>
      <ScrollProgress />
      <header className="site-header">
        <a className="brand" href="#welcome" aria-label="Back to top"><span className="brand-mark"><Heart size={14} fill="currentColor" /></span> a little universe</a>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          {links.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
        </nav>
        <div className="header-actions"><MusicPlayer /><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button></div>
      </header>
      <main>
        <Welcome onOpen={enterExperience} />
        {entered && <motion.div className="entry-sparkle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} />}
        <BirthdayReveal />
        <Memories />
        <LoveLetter />
      </main>
      <footer className="site-footer"><span>MADE WITH LOVE, JUST FOR ANSHI</span><Heart size={13} fill="currentColor" /><span>AND ALWAYS, WITH YOU IN MIND</span></footer>
    </>
  )
}