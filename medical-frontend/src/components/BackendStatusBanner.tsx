import { useBackendStatus } from '../hooks/useBackendStatus';

export default function BackendStatusBanner() {
  const { isOnline, checking } = useBackendStatus();

  if (checking) {
    return null; // Ne rien afficher pendant la vérification initiale
  }

  if (!isOnline) {
    return (
      <div className="backend-error-banner">
        <div className="backend-error-content">
          <span className="backend-error-icon">⚠️</span>
          <div>
            <strong>⚠️ Serveur Indisponible</strong>
            <p>Le backend n'est pas accessible. Assurez-vous que les services sont démarrés sur le port 8080.</p>
            <small>Veuillez consulter FIRST-RUN.md pour les instructions de démarrage.</small>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
