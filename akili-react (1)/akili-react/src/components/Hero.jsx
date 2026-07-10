import { useEffect, useRef, useState } from 'react'
import './Hero.css'

const WORDS = ['en un clic.', 'sans coder.', 'intelligemment.', 'avec Akili.']

const TERMINAL_LINES = [
  { type: 'result',  text: `<!DOCTYPE html>` },
  { type: 'info',    text: `  <html lang="fr">` },
  { type: 'info',    text: `    <head>` },
  { type: 'info',    text: `  <meta charset="UTF-8" />` },
  { type: 'info',    text: `  <meta name="viewport" content="width=device-width, initial-scale=1.0" />` },
  { type: 'info',    text: `  <title>Akili Intelligence</title>` },
  { type: 'info',    text: `  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />` },
  { type: 'info',    text: `  <link rel="stylesheet" href="styles.css" />` },
  { type: 'info',    text: `  <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>` },
  { type: 'info',    text: `    </head>` },
  { type: 'info',    text: `  </html>` },
  { type: 'info',    text: `  <body>` },
  { type: 'success', text: `    <h1>MERCI D'AVOIR SUIVI NOTRE PRESENTATION</h1>` },
  { type: 'info',    text: `  </body>` },
]

const PROMPT = 'C:\\AKILI>'

function TerminalTyper() {
  const [lines, setLines]     = useState([])
  const [current, setCurrent] = useState('')
  const [lineIdx, setLineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [paused, setPaused]   = useState(false)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (paused) return

    const line = TERMINAL_LINES[lineIdx]

    if (line.type === 'gap') {
      const t = setTimeout(() => {
        setLines((prev) => [...prev, line])
        setCharIdx(0)
        setLineIdx((idx) => (idx + 1) % TERMINAL_LINES.length)
      }, 80)
      return () => clearTimeout(t)
    }

    if (charIdx < line.text.length) {
      const speed = line.type === 'cmd' ? 12 : line.type === 'success' ? 7 : 5
      const t = setTimeout(() => {
        setCurrent(line.text.slice(0, charIdx + 1))
        setCharIdx((c) => c + 1)
      }, speed)
      return () => clearTimeout(t)
    }

    const isLast = lineIdx === TERMINAL_LINES.length - 1
    const pause  = isLast ? 2500 : line.type === 'cmd' ? 80 : 30
    const t = setTimeout(() => {
      setLines((prev) => [...prev, { type: line.type, text: line.text }])
      setCurrent('')
      setCharIdx(0)
      const next = (lineIdx + 1) % TERMINAL_LINES.length
      setLineIdx(next)
      if (next === 0) {
        setPaused(true)
        setTimeout(() => { setLines([]); setPaused(false) }, 800)
      }
    }, pause)

    return () => clearTimeout(t)
  }, [charIdx, lineIdx, paused])

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [lines, current])

  const activeLine = TERMINAL_LINES[lineIdx]

  return (
    <div className="terminal-body" ref={bodyRef}>
      {lines.map((l, i) =>
        l.type === 'gap'
          ? <div key={i} className="t-gap" />
          : (
            <div key={i} className={`t-line t-${l.type}`}>
              {l.type === 'cmd' && <span className="t-prompt">{PROMPT}</span>}
              <span>{l.text}</span>
            </div>
          )
      )}
      {activeLine && activeLine.type !== 'gap' && (
        <div className={`t-line t-${activeLine.type}`}>
          {activeLine.type === 'cmd' && <span className="t-prompt">{PROMPT}</span>}
          <span>{current}</span>
          <span className="t-cursor" />
        </div>
      )}
    </div>
  )
}

export default function Hero({ onStartClick }) {
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting]   = useState(false)

  const text = WORDS[wordIndex].slice(0, charIndex)

  useEffect(() => {
    const word = WORDS[wordIndex]
    let timeout

    if (!deleting) {
      if (charIndex < word.length) {
        timeout = setTimeout(() => setCharIndex((c) => c + 1), 90)
      } else {
        timeout = setTimeout(() => setDeleting(true), 1800)
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => setCharIndex((c) => c - 1), 55)
      } else {
        timeout = setTimeout(() => {
          setDeleting(false)
          setWordIndex((w) => (w + 1) % WORDS.length)
        }, 0)
      }
    }

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, wordIndex])

  return (
    <section className="hero" id="hero">
      <div className="hero-inner">

        <div className="hero-left">
          <h1>Automatisez votre quotidien</h1>

          <span className="typing-wrapper">
            <span className="typing-text">{text}</span>
            <span className="typing-cursor" />
          </span>

          <p className="hero-sub">
            <strong>AKILI</strong> <span className="accent">« intelligence »</span> en swahili
             est votre assistant d'automatisation. Déployez, gérez et facturez
            en quelques secondes, sans écrire une seule ligne de code.
          </p>

          <div className="hero-ctas">
            <button className="cta-primary" onClick={() => onStartClick?.()}>Commencer gratuitement</button>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-terminal">
            <div className="terminal-bar">
              <span className="t-win-icon">⊞</span>
              <span className="t-title">Invite de commandes — akili</span>
              <div className="t-win-controls">
                <span className="t-win-btn t-win-min">&#8211;</span>
                <span className="t-win-btn t-win-max">&#9633;</span>
                <span className="t-win-btn t-win-close">&#10005;</span>
              </div>
            </div>
            <TerminalTyper />
          </div>
        </div>

      </div>
    </section>
  )
}
