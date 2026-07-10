import { useEffect, useRef } from 'react'
import './Docs.css'

const STEPS = [
  {
    num: '01',
    title: 'Connectez votre espace de travail',
    text: <>Créez votre compte AKILI en 30 secondes. Reliez vos outils existants : serveurs, dossiers, logiciels de facturation. <strong>Aucune compétence technique requise.</strong></>,
  },
  {
    num: '02',
    title: 'Choisissez un script parmi les 27+',
    text: <>Parcourez notre bibliothèque de scripts classés par domaine. Sélectionnez celui qui correspond à votre besoin, <strong>configurez-le en quelques clics</strong>.</>,
  },
  {
    num: '03',
    title: 'Lancez et laissez AKILI travailler',
    text: <>Déclenchez l'automatisation manuellement ou planifiez-la. AKILI exécute, surveille et vous notifie. <strong>Vous récupérez du temps, chaque jour.</strong></>,
  },
]

export default function Docs() {
  const stepsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.2 }
    )
    stepsRef.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="docs" id="docs">
      <div className="section-header">
        <span className="section-tag">Comment ça marche</span>
        <h2 className="section-title">3 étapes vers <span>l'automatisation</span></h2>
        <p className="section-desc">De la connexion au résultat, AKILI vous guide à chaque étape sans friction.</p>
      </div>

      <div className="docs-steps">
        {STEPS.map((step, i) => (
          <div key={i} className="step" ref={(el) => (stepsRef.current[i] = el)}>
            <div className="step-num">{step.num}</div>
            <div className="step-body">
              <h3 className="step-title">{step.title}</h3>
              <p className="step-text">{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
