export default function Home() {
  return (
    <div className="page-shell">
      <section className="hero">
        <div className="hero-card">
          <div className="hero-badge">Bienvenue</div>
          <h1 className="hero-title">Votre clinique, en ligne</h1>
          <p className="hero-subtitle">
            Gérez l'essentiel en quelques clics : patients, médecins, rendez-vous et factures, sans distraction.
          </p>
          <div className="cta-buttons">
            <a className="btn btn-primary" href="/patients">👥 Ouvrir les dossiers</a>
            <a className="btn btn-outline-secondary" href="/appointments">📅 Planifier</a>
          </div>
          <div className="chip-row">
            <span className="chip">Patients</span>
            <span className="chip">Docteurs</span>
            <span className="chip">Rendez-vous</span>
            <span className="chip">Facturation</span>
          </div>
        </div>

        <div className="card card-quiet">
          <div className="card-body">
            <h5 className="mb-3">Raccourcis</h5>
            <div className="row g-3">
              {quickActions.map((item) => (
                <div className="col-sm-6" key={item.href}>
                  <a className="feature-card d-block text-decoration-none" href={item.href}>
                    <div className="feature-icon">{item.icon}</div>
                    <div className="fw-semibold text-dark">{item.title}</div>
                    <div className="text-muted small">{item.desc}</div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="row g-3">
          {highlights.map((item) => (
            <div className="col-md-4" key={item.title}>
              <div className="feature-card h-100">
                <div className="feature-icon">{item.icon}</div>
                <h6 className="fw-semibold mb-1">{item.title}</h6>
                <p className="text-muted small mb-0">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const quickActions = [
  { href: '/patients', title: 'Patients', desc: 'Consulter les dossiers', icon: '👥' },
  { href: '/doctors', title: 'Docteurs', desc: 'Voir les spécialités', icon: '🩺' },
  { href: '/appointments', title: 'Rendez-vous', desc: 'Créer un créneau', icon: '📅' },
  { href: '/billing', title: 'Facturation', desc: 'Émettre une facture', icon: '💳' },
];

const highlights = [
  { title: 'Aller à l’essentiel', desc: 'Navigation claire pour ce dont vous avez besoin maintenant.', icon: '✨' },
  { title: 'Toujours synchronisé', desc: 'Connecté à votre passerelle Spring Boot.', icon: '🔗' },
  { title: 'Prêt pour le mobile', desc: 'Interface légère qui reste lisible partout.', icon: '📱' },
];
