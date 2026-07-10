import { useEffect, useRef } from 'react'
import './Problems.css'

const PROBLEMS = [
  {
    icon: 'bi-hourglass-split',
    label: 'Temps perdu',
    title: 'Des heures englouties chaque semaine',
    text: "Vos équipes passent des heures à copier des données entre outils, relancer manuellement des clients et mettre à jour des tableaux de bord. Un travail à faible valeur qui s'accumule, semaine après semaine.",
  },
  {
    icon: 'bi-exclamation-triangle',
    label: 'Erreurs humaines',
    title: 'Des fautes qui coûtent cher',
    text: 'Un e-mail oublié, un chiffre mal saisi, une échéance manquée — les processus manuels génèrent des erreurs inévitables qui nuisent à votre réputation et alourdissent votre charge de travail.',
  },
  {
    icon: 'bi-eye-slash',
    label: 'Manque de visibilité',
    title: 'Vous découvrez les problèmes trop tard',
    text: "Vos données sont éparpillées dans plusieurs outils. Pas d'alertes, pas de vue unifiée — vous apprenez qu'un processus a échoué après que le dommage soit déjà fait.",
  },
]

export default function Problems() {
  const cardsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    )
    cardsRef.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="problems">
      <div className="section-header">
        <span className="section-tag">Problèmes à résoudre</span>
        <h2 className="section-title">Vous vous reconnaissez <span>dans ces situations ?</span></h2>
        <p className="section-desc">Avant AKILI, voici ce que vivent la plupart de nos clients au quotidien.</p>
      </div>

      <div className="problems-grid">
        {PROBLEMS.map((p, i) => (
          <div key={i} className="problem-card" ref={(el) => (cardsRef.current[i] = el)}>
            <div className="problem-icon-wrap">
              <i className={`bi ${p.icon}`} />
            </div>
            <span className="problem-label">{p.label}</span>
            <h3 className="problem-title">{p.title}</h3>
            <p className="problem-text">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
