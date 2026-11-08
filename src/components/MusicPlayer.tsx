import { useRef, useState } from 'react'
import { Disc3, Pause, Play } from 'lucide-react'
import { birthday } from '../data/birthday'

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [unavailable, setUnavailable] = useState(false)

  async function toggleMusic() {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }
    try {
      await audio.play()
      setPlaying(true)
      setUnavailable(false)
    } catch {
      setUnavailable(true)
      setPlaying(false)
    }
  }

  return (
    <div className="music-wrap">
      <audio
        ref={audioRef}
        src={birthday.songSrc}
        loop
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />
      <button className={`music-button ${playing ? 'is-playing' : ''}`} onClick={toggleMusic} aria-label={playing ? 'Pause music' : 'Play music'}>
        <span className="music-disc"><Disc3 size={17} /></span>
        <span>{playing ? 'Pause our song' : 'Play our song'}</span>
        {playing ? <Pause size={14} /> : <Play size={14} />}
      </button>
      {unavailable && <span className="music-hint">Add your audio file as public/music/co2.mp3</span>}
    </div>
  )
}