import { useEffect, useState } from 'react';
import { useApi } from '../hooks/useApi';
import { doctorService } from '../api/doctorService';
import type { Doctor } from '../types';
import DoctorForm from './DoctorForm';

export default function DoctorList() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const { loading, error, execute } = useApi();

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      const data = await execute(doctorService.getAll());
      setDoctors(data || []);
    } catch {
      // Error handled by hook
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce docteur?')) {
      return;
    }
    try {
      await execute(doctorService.delete(id));
      await loadDoctors();
    } catch {
      // Error handled by hook
    }
  };

  const handleEdit = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setEditingId(doctor.id || null);
    setShowForm(true);
  };

  const handleFormSubmit = async (data: Doctor) => {
    try {
      if (editingId) {
        await execute(doctorService.update(editingId, data));
      } else {
        await execute(doctorService.create(data));
      }
      setShowForm(false);
      setEditingId(null);
      setSelectedDoctor(null);
      await loadDoctors();
    } catch {
      // Error handled by hook
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>👨‍⚕️ Gestion des Docteurs</h1>
        <button
          className="btn btn-primary"
          onClick={() => {
            setSelectedDoctor(null);
            setEditingId(null);
            setShowForm(true);
          }}
        >
          ➕ Nouveau Docteur
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {showForm && (
        <DoctorForm
          doctor={selectedDoctor}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingId(null);
            setSelectedDoctor(null);
          }}
        />
      )}

      {loading && <div className="spinner-border">Chargement...</div>}

      {!loading && doctors.length === 0 && (
        <div className="alert alert-info">Aucun docteur trouvé</div>
      )}

      {!loading && doctors.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Spécialité</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((doctor) => (
                <tr key={doctor.id}>
                  <td>{doctor.id}</td>
                  <td>{doctor.name}</td>
                  <td>{doctor.speciality}</td>
                  <td>{doctor.email}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleEdit(doctor)}
                    >
                      ✏️ Éditer
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(doctor.id!)}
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
