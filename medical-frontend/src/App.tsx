import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from './components/Layout';
import Home from './pages/Home';
import PatientList from './components/PatientList';
import DoctorList from './components/DoctorList';
import AppointmentReservation from './components/AppointmentReservation';
import Billing from './components/Billing';
import './App.css';

// Créer une instance QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/patients" element={<PatientList />} />
            <Route path="/doctors" element={<DoctorList />} />
            <Route path="/appointments" element={<AppointmentReservation />} />
            <Route path="/billing" element={<Billing />} />
            <Route
              path="*"
              element={
                <div className="alert alert-warning mt-5">
                  <h3>404 - Page Non Trouvée</h3>
                  <p>La page que vous recherchez n'existe pas.</p>
                  <a href="/" className="btn btn-primary">
                    Retour à l'accueil
                  </a>
                </div>
              }
            />
          </Routes>
        </Layout>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
