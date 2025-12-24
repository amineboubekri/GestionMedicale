# 🏥 Frontend - Plateforme de Gestion Médicale

Frontend React/TypeScript pour la plateforme de gestion médicale basée sur microservices Spring Boot.

## 📋 Technologies

- **React 19.2** - Bibliothèque UI
- **TypeScript** - Typage fort
- **Vite** - Bundler ultra-rapide (< 100ms)
- **React Router v6** - Routage SPA
- **TanStack Query v5** - State management/caching
- **Axios** - Client HTTP
- **Bootstrap 5** - Framework CSS

## 📂 Structure du Projet

```
medical-frontend/
├── src/
│   ├── api/                    # Services API
│   │   ├── axiosConfig.ts     # Configuration Axios
│   │   ├── patientService.ts  # API Patients
│   │   ├── doctorService.ts   # API Docteurs
│   │   ├── appointmentService.ts  # API Rendez-vous
│   │   └── billingService.ts  # API Facturation
│   │
│   ├── components/             # Composants réutilisables
│   │   ├── Layout.tsx         # Layout principal
│   │   ├── PatientList.tsx    # Liste des patients
│   │   ├── PatientForm.tsx    # Formulaire patient
│   │   ├── DoctorList.tsx     # Liste des docteurs
│   │   ├── DoctorForm.tsx     # Formulaire docteur
│   │   ├── AppointmentReservation.tsx  # Réservation RDV
│   │   └── Billing.tsx        # Facturation
│   │
│   ├── pages/                  # Pages principales
│   │   └── Home.tsx           # Accueil
│   │
│   ├── hooks/                  # Hooks personnalisés
│   │   └── useApi.ts          # Hook pour requêtes API
│   │
│   ├── types/                  # Types TypeScript
│   │   └── index.ts           # Interfaces du projet
│   │
│   ├── utils/                  # Utilitaires
│   │
│   ├── App.tsx                # Composant principal + Routage
│   ├── App.css                # Styles globaux
│   ├── main.tsx               # Point d'entrée
│   └── index.css              # Styles de base
│
└── package.json
```

## 🚀 Démarrage

### Prérequis

- Node.js 18+
- npm ou yarn

### Installation

```bash
cd medical-frontend
npm install
```

### Démarrage en développement

```bash
npm run dev
```

L'application sera disponible à `http://localhost:5173`

### Build production

```bash
npm run build
```

Les fichiers compilés seront dans le répertoire `dist/`

## 🔌 Configuration API

L'API Gateway backend doit être accessible à `http://localhost:8080`

### Endpoints utilisés

```
GET/POST    /api/patients
GET/PUT     /api/patients/:id
DELETE      /api/patients/:id
GET         /api/patients/:id/exists

GET/POST    /api/doctors
GET/PUT     /api/doctors/:id
DELETE      /api/doctors/:id

GET/POST    /api/appointments
GET         /api/appointments/:id
GET         /api/appointments/:id/details
GET         /api/appointments/patient/:patientId
GET         /api/appointments/doctor/:doctorId
PUT         /api/appointments/:id
DELETE      /api/appointments/:id

POST        /api/bills/generate
GET         /api/bills/health
```

## 📱 Fonctionnalités

### 👥 Gestion des Patients

- ✅ Voir la liste des patients
- ✅ Ajouter un nouveau patient
- ✅ Modifier les infos d'un patient
- ✅ Supprimer un patient
- ✅ Validation côté client (nom, email, âge)

### 👨‍⚕️ Gestion des Docteurs

- ✅ Voir la liste des docteurs
- ✅ Ajouter un nouveau docteur
- ✅ Modifier les infos d'un docteur
- ✅ Supprimer un docteur
- ✅ Sélection de spécialité

### 📅 Réservation de Rendez-vous

- ✅ Voir tous les rendez-vous
- ✅ Sélectionner patient + docteur + date
- ✅ Validation de la date (futur)
- ✅ Affichage avec noms patient/docteur
- ✅ Annulation de rendez-vous

### 💰 Facturation

- ✅ Sélection rendez-vous pour facturation
- ✅ Génération automatique de facture
- ✅ Calcul tarif basé sur spécialité:
  - Cardiologue: 75€ (1.5x)
  - Chirurgien: 100€ (2x)
  - Dentiste: 60€ (1.2x)
  - Ophtalmologue: 65€ (1.3x)
  - Autres: 50€
- ✅ Affichage liste factures générées
- ✅ Statistiques (total factures, montant)

## 🔐 Gestion des Erreurs

Le hook `useApi` gère automatiquement:

- ✅ États de chargement
- ✅ Messages d'erreur API
- ✅ Retry automatique (1 tentative)
- ✅ Affichage des alerts Bootstrap

## 🎨 Design & UI

- **Bootstrap 5** pour composants standard
- **Icônes emoji** pour meilleure UX
- **Responsive Design** - Mobile, Tablet, Desktop
- **Colors**:
  - Primaire: Bleu (#007bff)
  - Succès: Vert (#28a745)
  - Danger: Rouge (#dc3545)

## 📚 Services API

Chaque service API propose:

```typescript
// patientService
getAll(): Promise<Patient[]>
getById(id): Promise<Patient>
create(patient): Promise<Patient>
update(id, patient): Promise<Patient>
delete(id): Promise<void>
checkExists(id): Promise<boolean>
```

## 🧪 Exemple de Consommation d'API

```typescript
import { patientService } from '../api/patientService';
import { useApi } from '../hooks/useApi';

function MyComponent() {
  const { data, loading, error, execute } = useApi();

  const loadPatients = async () => {
    try {
      const patients = await execute(patientService.getAll());
      console.log(patients);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <button onClick={loadPatients}>
      {loading ? 'Chargement...' : 'Charger les patients'}
    </button>
  );
}
```

## 🌐 Déploiement

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

### Variables d'environnement

```
VITE_API_URL=http://localhost:8080
```

## 📝 Notes de développement

- Tous les appels API passent par `axiosConfig.ts`
- Les erreurs API sont centralisées dans le hook `useApi`
- TypeScript apporte l'autocomplétion sur tous les objets métier
- React Router permet la navigation SPA fluide

## 🚧 Améliorations futures

- [ ] Authentification JWT
- [ ] Pagination des listes
- [ ] Recherche/filtrage
- [ ] Graphiques facturation
- [ ] Export PDF factures
- [ ] Dark mode
- [ ] Notifications toast
- [ ] Tests unitaires (Vitest)
- [ ] Tests E2E (Cypress)

## 📞 Support

Pour toute question, consultez:
- Documentation backend: `BACKEND/README.md`
- Architecture complète: `BACKEND/ARCHITECTURE.md`

---

**Dernière mise à jour:** Décembre 2025
