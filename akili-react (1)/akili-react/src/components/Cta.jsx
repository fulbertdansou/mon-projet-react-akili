import './Cta.css'

export default function Cta({ onStartClick }) {
  return (
    <section className="cta">
      <div className="cta-glow" aria-hidden="true" />

      <div className="cta-inner">
        <span className="section-tag">Passez à l'action</span>

        <h2 className="cta-title">
          Prêt à reprendre le contrôle<br />
          de <span>votre temps ?</span>
        </h2>

        <p className="cta-desc">
          Rejoignez les équipes qui ont déjà automatisé leurs processus avec AKILI.
          Démarrez en 30 secondes, sans compétence technique.
        </p>

        <div className="cta-actions">
          <button className="cta-btn-primary" onClick={() => onStartClick?.()}>
            Commencer gratuitement
            <i className="bi bi-arrow-right" />
          </button>
          <button className="cta-btn-secondary" onClick={() => onStartClick?.()}>Voir une démo</button>
        </div>

        <p className="cta-trust">
          <i className="bi bi-shield-check" />
          Sans carte bancaire &nbsp;·&nbsp; Annulation à tout moment &nbsp;·&nbsp; Support inclus
        </p>
      </div>
    </section>
  )
}
