import { useEffect, useRef } from 'react'
import './Audience.css'

const PROFILES = [
  {
    icon: <i className="bi bi-code-slash"></i>,
    title: 'DEVELOPPEURS',
    desc: 'Automatisez vos pipelines CI/CD, vos déploiements et vos tâches répétitives pour vous concentrer sur ce qui compte vraiment : coder.',
  },
  {
    icon: <i className="bi bi-person-fill"></i>,
    title: 'FREELANCES',
    desc: "Gérez vos factures, relances et rapports clients en automatique. Passez moins de temps sur l'administratif, plus sur vos missions.",
  },
  {
    icon: <i className="bi bi-mortarboard-fill"></i>,
    title: 'ETUDIANTS',
    desc: "Organisez vos fichiers, automatisez vos rappels et optimisez votre workflow sans avoir besoin d'expérience en programmation.",
  },
  {
    icon: <i className="bi bi-pc-display-horizontal"></i>,
    title: 'ADMINISTRATEURS',
    desc: 'Supervisez vos systèmes, planifiez vos sauvegardes et recevez des alertes automatiques avant que les problèmes ne surviennent.',
  },
  {
    icon: <i className="bi bi-journal-text"></i>,
    title: 'PROJECT MANAGERS',
    desc: "Synchronisez vos outils, générez vos rapports d'avancement et notifiez votre équipe automatiquement à chaque étape clé.",
  },
]

export default function Audience() {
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
    <section className="audience" id="audience">
      <div className="section-header">
        <span className="section-tag">Pour qui ?</span>
        <h2 className="section-title">Fait pour <span>tout le monde</span></h2>
        <p className="section-desc">
          Que vous soyez développeur, freelance ou étudiant, AKILI s'adapte à votre rythme et à vos besoins.
        </p>
      </div>

      <div className="audience-grid">
        {PROFILES.map((p, i) => (
          <div
            key={i}
            className="audience-card"
            ref={(el) => (cardRefs.current[i] = el)}
          >
            <span className="audience-icon">{p.icon}</span>
            <h3 className="audience-card-title">{p.title}</h3>
            <p className="audience-card-desc">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
