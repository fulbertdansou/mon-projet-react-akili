import { useState } from 'react'
import './Login.css'
import Logo from './Logo'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(email, password) {
  const errors = {}
  if (!email) errors.email = "L'adresse email est requise."
  else if (!EMAIL_RE.test(email)) errors.email = "Format d'email invalide."
  if (!password) errors.password = 'Le mot de passe est requis.'
  return errors
}

function ForgotModal({ onClose }) {
  const [forgotEmail, setForgotEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSend = () => {
    if (!EMAIL_RE.test(forgotEmail)) return
    setSent(true)
    setTimeout(onClose, 3000)
  }

  return (
    <div className="forgot-overlay" onClick={onClose}>
      <div className="forgot-modal" onClick={(e) => e.stopPropagation()}>
        <button className="forgot-close" onClick={onClose} aria-label="Fermer">×</button>
        <h3 className="forgot-title">Réinitialiser le mot de passe</h3>
        <p className="forgot-desc">
          Entrez votre email et nous vous enverrons un lien de réinitialisation.
        </p>
        {sent ? (
          <p className="forgot-success">
            <i className="bi bi-check-circle" /> Lien envoyé à <strong>{forgotEmail}</strong>
          </p>
        ) : (
          <>
            <input
              className="login-input"
              type="email"
              placeholder="vous@exemple.com"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              autoFocus
            />
            <button className="login-btn forgot-send-btn" onClick={handleSend}>
              Envoyer le lien
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default function Login({ onBack, onRegister }) {
  const [email, setEmail]           = useState('')
  const [password, setPassword]     = useState('')
  const [showPwd, setShowPwd]       = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [touched, setTouched]       = useState({ email: false, password: false })
  const [loading, setLoading]       = useState(false)
  const [forgotOpen, setForgotOpen] = useState(false)

  const errors  = validate(email, password)
  const isValid = Object.keys(errors).length === 0

  const blur = (field) => setTouched((t) => ({ ...t, [field]: true }))

  const handleSubmit = () => {
    setTouched({ email: true, password: true })
    if (!isValid) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      alert('Connexion réussie ! Bienvenue sur AKILI.')
    }, 1800)
  }

  return (
    <div className="login-page">
      {forgotOpen && <ForgotModal onClose={() => setForgotOpen(false)} />}

      <div className="login-card">
        <div className="login-logo">
          <Logo />
        </div>

        <h2 className="login-title">Bon retour</h2>
        <p className="login-sub">Connectez-vous à votre espace AKILI</p>

        <div className="login-socials">
          <button className="social-login-btn">
            <i className="bi bi-google" />
            <span>Google</span>
          </button>
          <button className="social-login-btn">
            <i className="bi bi-github" />
            <span>GitHub</span>
          </button>
        </div>

        <div className="login-divider"><span>ou</span></div>

        <div className="login-field">
          <label className="login-label">Adresse email</label>
          <input
            className={`login-input${touched.email && errors.email ? ' input-error' : ''}`}
            type="email"
            placeholder="vous@exemple.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => blur('email')}
          />
          {touched.email && errors.email && (
            <span className="field-error">
              <i className="bi bi-exclamation-circle" /> {errors.email}
            </span>
          )}
        </div>

        <div className="login-field">
          <div className="login-label-row">
            <label className="login-label">Mot de passe</label>
            <button className="login-forgot" onClick={() => setForgotOpen(true)}>
              Mot de passe oublié ?
            </button>
          </div>
          <div className="password-wrap">
            <input
              className={`login-input${touched.password && errors.password ? ' input-error' : ''}`}
              type={showPwd ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => blur('password')}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            />
            <button
              className="password-toggle"
              type="button"
              tabIndex={-1}
              onClick={() => setShowPwd((s) => !s)}
              aria-label={showPwd ? 'Masquer' : 'Afficher'}
            >
              <i className={`bi ${showPwd ? 'bi-eye-slash' : 'bi-eye'}`} />
            </button>
          </div>
          {touched.password && errors.password && (
            <span className="field-error">
              <i className="bi bi-exclamation-circle" /> {errors.password}
            </span>
          )}
        </div>

        <label className="remember-row">
          <span className="remember-checkbox-wrap">
            <input
              type="checkbox"
              className="remember-check"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span className="remember-custom" />
          </span>
          <span className="remember-label">Se souvenir de moi</span>
        </label>

        <button className="login-btn" onClick={handleSubmit} disabled={loading}>
          {loading
            ? <><span className="spinner" /> Connexion…</>
            : 'Se connecter'
          }
        </button>

        <p className="login-register-hint">
          Pas encore de compte ?{' '}
          <button className="login-link-btn" onClick={() => onRegister?.()}>
            Créer un compte
          </button>
        </p>

        <button className="login-back" onClick={() => onBack?.()}>
          ← Retour à l'accueil
        </button>
      </div>
    </div>
  )
}
