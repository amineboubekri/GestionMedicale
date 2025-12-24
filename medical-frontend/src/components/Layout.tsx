import { Link } from 'react-router-dom';
import './Layout.css';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="layout-wrapper">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <Link className="navbar-brand" to="/">
            🏥 Gestion Médicale
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/patients">
                  👥 Patients
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/doctors">
                  👨‍⚕️ Docteurs
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/appointments">
                  📅 Rendez-vous
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/billing">
                  💰 Facturation
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <main className="layout-content">
        <div className="container">
          {children}
        </div>
      </main>

      <footer>
        <p>&copy; 2025 Plateforme de Gestion Médicale. Tous droits réservés.</p>
      </footer>
    </div>
  );
}
