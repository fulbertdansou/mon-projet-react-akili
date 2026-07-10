import { useRef } from 'react'
import './Footer.css'

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  const emailRef = useRef(null)

  const handleNewsletter = () => {
    const val = emailRef.current?.value
    if (val && val.includes('@')) {
      alert(`Merci ! ${val} a bien été ajouté à la newsletter.`)
      emailRef.current.value = ''
    }
  }

  return (
    <footer className="footer">
      <div className="footer-grid">

        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-name">AKILI</span>
            <span className="footer-logo-sub">intelligence</span>
          </div>
          <p className="footer-tagline">
            AKILI <em>intelligence</em> en swahili automatise vos tâches répétitives
            pour que vous puissiez vous concentrer sur l'essentiel.
          </p>
          <div className="footer-socials">
            <a className="social-btn" href="#" title="Twitter / X"><i class="bi bi-twitter-x"></i></a>
            <a className="social-btn" href="#" title="LinkedIn"><i class="bi bi-linkedin"></i></a>
            <a className="social-btn" href="#" title="GitHub"><i class="bi bi-github"></i></a>
            <a className="social-btn" href="#" title="Discord"><i class="bi bi-discord"></i></a>
          </div>
        </div>

        <div>
          <h4 className="footer-col-title">PRODUITS</h4>
          <ul className="footer-links">
            <li><a href="#" onClick={(e) => { e.preventDefault(); scrollTo('docs') }}>DOCS</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); scrollTo('service') }}>SERVICES</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); scrollTo('tarifs') }}>TARIFS</a></li>
          
          </ul>
        </div>

        <div className="footer-newsletter">
          <h4 className="footer-col-title">INFORMATIONS</h4>
          <p>Recevez les nouveaux scripts et mises à jour directement dans votre boîte mail.</p>
          <div className="newsletter-form">
            <input
              className="newsletter-input"
              type="email"
              placeholder="votre@email.com"
              ref={emailRef}
            />
            <button className="newsletter-btn" style={{ color: 'white' }} onClick={handleNewsletter}>
              S'abonner
            </button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p className="footer-copy">
          © {new Date().getFullYear()} <span>AKILI</span>. Tous droits réservés.
        </p>
        <div className="footer-legal">
          <a href="#">Confidentialités</a>
          <a href="#">CGU</a>
          <a href="#">Mentions légales</a>
        </div>
      </div>
    </footer>
  )
}
