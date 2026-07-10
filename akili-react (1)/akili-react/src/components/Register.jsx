import { useState } from 'react'
import './Login.css'

export default function Register({ onBack, onLogin }) {
  const [loading, setLoading] = useState(false)
  const [name, setName]       = useState('')
  const [email, setEmail]     = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = () => {
    if (!name || !email || !password) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      alert('Compte créé ! Bienvenue sur AKILI.')
    }, 1800)
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <span className="login-logo-name">AKILI</span>
          <span className="login-logo-sub">intelligence</span>
        </div>

        <h2 className="login-title">Créer un compte</h2>
        <p className="login-sub">Rejoignez l'espace AKILI</p>

        <div className="login-socials">
          <button className="social-login-btn" title="Continuer avec Gmail">
            <i className="bi bi-google"></i>
            <span>Gmail</span>
          </button>
          <button className="social-login-btn" title="Continuer avec GitHub">
            <i className="bi bi-github"></i>
            <span>GitHub</span>
          </button>
          <button className="social-login-btn" title="Continuer avec Discord">
            <i className="bi bi-discord"></i>
            <span>Discord</span>
          </button>
        </div>

        <div className="login-divider"><span>ou</span></div>

        <div className="login-field">
          <label className="login-label">Nom complet</label>
          <input
            className="login-input"
            type="text"
            placeholder="Votre nom"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="login-field">
          <label className="login-label">Adresse email</label>
          <input
            className="login-input"
            type="email"
            placeholder="vous@exemple.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="login-field">
          <label className="login-label">Mot de passe</label>
          <input
            className="login-input"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          />
        </div>

        <button className="login-btn" onClick={handleSubmit} disabled={loading}>
          {loading ? <><span className="spinner" /> Création…</> : "S'identifier"}
        </button>

        <p className="login-register-hint">
          Déjà un compte ?{' '}
          <button className="login-link-btn" onClick={() => onLogin?.()}>
            Se connecter
          </button>
        </p>

        <button className="login-back" onClick={() => onBack?.()}>
          ← Retour à l'accueil
        </button>
      </div>
    </div>
  )
}
