import { useEffect, useState } from 'react';
import { useApi } from '../hooks/useApi';
import { patientService } from '../api/patientService';
import type { Patient } from '../types';
import PatientForm from './PatientForm';

export default function PatientList() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const { loading, error, execute } = useApi();

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const data = await execute(patientService.getAll());
      setPatients(data || []);
    } catch {
      // Error handled by hook
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce patient?')) {
      return;
    }
    try {
      await execute(patientService.delete(id));
      await loadPatients();
    } catch {
      // Error handled by hook
    }
  };

  const handleEdit = (patient: Patient) => {
    setSelectedPatient(patient);
    setEditingId(patient.id || null);
    setShowForm(true);
  };

  const handleFormSubmit = async (data: Patient) => {
    try {
      if (editingId) {
        await execute(patientService.update(editingId, data));
      } else {
        await execute(patientService.create(data));
      }
      setShowForm(false);
      setEditingId(null);
      setSelectedPatient(null);
      await loadPatients();
    } catch {
      // Error handled by hook
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>👥 Gestion des Patients</h1>
        <button
          className="btn btn-primary"
          onClick={() => {
            setSelectedPatient(null);
            setEditingId(null);
            setShowForm(true);
          }}
        >
          ➕ Nouveau Patient
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {showForm && (
        <PatientForm
          patient={selectedPatient}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingId(null);
            setSelectedPatient(null);
          }}
        />
      )}

      {loading && <div className="spinner-border">Chargement...</div>}

      {!loading && patients.length === 0 && (
        <div className="alert alert-info">Aucun patient trouvé</div>
      )}

      {!loading && patients.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Email</th>
                <th>Âge</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id}>
                  <td>{patient.id}</td>
                  <td>{patient.name}</td>
                  <td>{patient.email}</td>
                  <td>{patient.age}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleEdit(patient)}
                    >
                      ✏️ Éditer
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(patient.id!)}
                    >
                      🗑️ Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
