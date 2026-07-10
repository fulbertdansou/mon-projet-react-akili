import { useState } from 'react'
import './Navbar.css'
import Logo from './Logo'

export default function Navbar({ onStartClick }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav>
        <Logo onClick={() => scrollTo('hero')} />

        <ul className="nav-links">
          <li><a href="docs.html">DOCS</a></li>
          <li><a href="#service"  onClick={(e) => { e.preventDefault(); scrollTo('service')  }}>SERVICES</a></li>
          <li><a href="#tarifs"   onClick={(e) => { e.preventDefault(); scrollTo('tarifs')   }}>TARIFS</a></li>
        </ul>

        <button className="btn-start" onClick={() => onStartClick?.()}>Commencer</button>

        <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      <div className={`nav-mobile${menuOpen ? ' open' : ''}`}>
        <a href="docs.html" onClick={() => setMenuOpen(false)}>DOCS</a>
        <a href="#service" onClick={(e) => { e.preventDefault(); scrollTo('service') }}>SERVICES</a>
        <a href="#tarifs"  onClick={(e) => { e.preventDefault(); scrollTo('tarifs')  }}>TARIFS</a>
        <button className="btn-start" onClick={() => { setMenuOpen(false); onStartClick?.() }}>Commencer</button>
      </div>
    </>
  )
}
