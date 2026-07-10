import { useEffect, useRef } from 'react'
import './Service.css'

const SERVICES = [
  { icon: <i className="bi bi-mortarboard-fill"></i>, title: 'Déploiement',            tags: ['CI/CD', 'Rollback', 'Planification'],   text: 'Déployez vos applications automatiquement. Planifiez des déploiements en dehors des heures de pointe, gérez les rollbacks et recevez des alertes en temps réel.' },
  { icon: <i className="bi bi-folder"></i>, title: 'Gestion de fichiers',    tags: ['Tri auto', 'Compression', 'Archivage'],  text: 'Organisez, renommez, compressez et déplacez des milliers de fichiers en un clic. Créez des règles intelligentes de tri automatique selon le type, la date ou le contenu.' },
  { icon: <i className="bi bi-credit-card"></i>, title: 'Facturation',             tags: ['PDF', 'Relances', 'Export'],             text: 'Générez et envoyez vos factures automatiquement chaque fin de mois. Suivez les paiements, relancez les impayés et exportez votre comptabilité sans effort.' },
  { icon: <i className="bi bi-bar-chart"></i>, title: 'Rapports & Analytics',   tags: ['KPIs', 'Scheduling', 'Email auto'],      text: 'Consolidez vos données et générez des rapports hebdomadaires ou mensuels. Envoyez-les automatiquement aux bonnes personnes au bon moment.' },
  { icon: <i className="bi bi-bell"></i>, title: 'Notifications & Alertes',tags: ['Slack', 'SMS', 'Webhooks'],              text: 'Configurez des alertes intelligentes sur vos systèmes, stocks ou indicateurs métier. Recevez des notifications sur Slack, email ou SMS.' },
  { icon: <i className="bi bi-arrow-repeat"></i>, title: 'Synchronisation',        tags: ['CRM', 'API', 'Webhooks'],                text: 'Synchronisez automatiquement vos bases de données, CRM et outils SaaS. Évitez les doublons et gardez toutes vos plateformes cohérentes en permanence.' },
]

export default function Service() {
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
    <section className="service" id="service">
      <div className="section-header">
        <span className="section-tag">Nos services</span>
        <h2 className="section-title">6 domaines d'<span>automatisation</span></h2>
        <p className="section-desc">Chaque domaine regroupe des scripts puissants conçus pour vous faire gagner du temps sur vos tâches les plus répétitives.</p>
      </div>

      <div className="service-grid">
        {SERVICES.map((s, i) => (
          <div key={i} className="service-card" ref={(el) => (cardRefs.current[i] = el)}>
            <span className="service-icon">{s.icon}</span>
            <h3 className="service-card-title">{s.title}</h3>
            <p className="service-card-text">{s.text}</p>
            <div className="service-card-tags">
              {s.tags.map((t) => <span className="service-tag" key={t}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
