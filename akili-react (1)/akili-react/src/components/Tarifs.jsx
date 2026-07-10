import { useEffect, useRef } from 'react'
import './Tarifs.css'

const PLANS = [
  {
    plan: 'Free', price: '0 XOF', period: '/ mois', popular: false,
    desc: 'Pour découvrir AKILI et tester les fonctions essentielles sans engagement.',
    features: ['Accès à 3 scripts de base', '1 automatisation active', 'Notifications email', 'Support communautaire'],
    btnLabel: 'Commencer gratuitement', btnClass: 'tarif-btn-outline', redirect: true,
  },
  {
    plan: 'Pro', price: '20 000 XOF', period: '/ mois', popular: true,
    desc: 'Accès complet à tous les scripts pour automatiser votre activité au quotidien.',
    features: ['27+ scripts disponibles', 'Automatisations illimitées', 'Planification avancée', 'Notifications Slack & SMS', 'Support prioritaire', 'Mises à jour incluses'],
    btnLabel: 'Choisir Pro', btnClass: 'tarif-btn-solid', redirect: true,
  },
  {
    plan: 'Enterprise', price: 'Devis', period: '', popular: false,
    desc: 'Accompagnement personnalisé et scripts sur mesure pour vos besoins métier.',
    features: ['Scripts sur mesure', 'Intégrations personnalisées', 'SLA garanti', 'Account manager dédié', 'Formation équipe incluse'],
    btnLabel: 'Nous contacter', btnClass: 'tarif-btn-outline', redirect: false,
  },
]

export default function Tarifs({ onStartClick }) {
  const cardRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    )
    cardRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="tarifs" id="tarifs">
      <div className="section-header">
        <span className="section-tag">Tarifs</span>
        <h2 className="section-title">Un plan pour <span>chaque besoin</span></h2>
        <p className="section-desc">Démarrez gratuitement, évoluez selon votre rythme. Sans engagement.</p>
      </div>

      <div className="tarifs-grid">
        {PLANS.map((p, i) => (
          <div key={i} className="tarif-card" ref={(el) => (cardRefs.current[i] = el)}>
            {p.popular && <span className="tarif-badge">⭐ Populaire</span>}
            <div className="tarif-plan">{p.plan}</div>
            <div className="tarif-price">
              <span className="tarif-price-val">{p.price}</span>
              {p.period && <span className="tarif-price-period">{p.period}</span>}
            </div>
            <p className="tarif-desc">{p.desc}</p>
            <ul className="tarif-features">
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <button className={`tarif-btn ${p.btnClass}`} onClick={p.redirect ? () => onStartClick?.() : undefined}>{p.btnLabel}</button>
          </div>
        ))}
      </div>
    </section>
  )
}
