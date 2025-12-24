import { useEffect, useState } from 'react';
import { useApi } from '../hooks/useApi';
import { appointmentService } from '../api/appointmentService';
import { patientService } from '../api/patientService';
import { doctorService } from '../api/doctorService';
import type { Appointment, Patient, Doctor, AppointmentDetail } from '../types';

export default function AppointmentReservation() {
  const [appointments, setAppointments] = useState<AppointmentDetail[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    patientId: '',
    doctorId: '',
    appointmentDate: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const { loading, error, execute } = useApi<any>();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [appointmentsData, patientsData, doctorsData] = await Promise.all([
        execute(appointmentService.getAll()),
        execute(patientService.getAll()),
        execute(doctorService.getAll()),
      ]);

      setAppointments(appointmentsData || []);
      setPatients(patientsData || []);
      setDoctors(doctorsData || []);
    } catch {
      // Error handled by hook
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.patientId) {
      newErrors.patientId = 'Le patient est obligatoire';
    }
    if (!formData.doctorId) {
      newErrors.doctorId = 'Le docteur est obligatoire';
    }
    if (!formData.appointmentDate) {
      newErrors.appointmentDate = 'La date est obligatoire';
    } else {
      const selectedDate = new Date(formData.appointmentDate);
      if (selectedDate < new Date()) {
        newErrors.appointmentDate =
          'La date doit être dans le futur';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const appointment: Appointment = {
        patientId: parseInt(formData.patientId),
        doctorId: parseInt(formData.doctorId),
        appointmentDate: new Date(formData.appointmentDate).toISOString(),
        status: 'SCHEDULED',
      };

      await execute(appointmentService.create(appointment));

      setFormData({
        patientId: '',
        doctorId: '',
        appointmentDate: '',
      });
      setShowForm(false);
      await loadData();
    } catch {
      // Error handled by hook
    }
  };

  const handleDelete = async (id: number) => {
    if (
      !window.confirm('Êtes-vous sûr de vouloir annuler ce rendez-vous?')
    ) {
      return;
    }
    try {
      await execute(appointmentService.delete(id));
      await loadData();
    } catch {
      // Error handled by hook
    }
  };

  const getPatientName = (id: number) => {
    return patients.find((p) => p.id === id)?.name || 'Inconnu';
  };

  const getDoctorName = (id: number) => {
    return doctors.find((d) => d.id === id)?.name || 'Inconnu';
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>📅 Gestion des Rendez-vous</h1>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '❌ Fermer' : '➕ Nouvelle Réservation'}
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {showForm && (
        <div className="card mb-4">
          <div className="card-header bg-primary text-white">
            <h5>📅 Réserver un Rendez-vous</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Patient</label>
                  <select
                    className={`form-control ${
                      errors.patientId ? 'is-invalid' : ''
                    }`}
                    value={formData.patientId}
                    onChange={(e) =>
                      setFormData({ ...formData, patientId: e.target.value })
                    }
                  >
                    <option value="">-- Sélectionnez un patient --</option>
                    {patients.map((patient) => (
                      <option key={patient.id} value={patient.id}>
                        {patient.name}
                      </option>
                    ))}
                  </select>
                  {errors.patientId && (
                    <div className="invalid-feedback">{errors.patientId}</div>
                  )}
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Docteur</label>
                  <select
                    className={`form-control ${
                      errors.doctorId ? 'is-invalid' : ''
                    }`}
                    value={formData.doctorId}
                    onChange={(e) =>
                      setFormData({ ...formData, doctorId: e.target.value })
                    }
                  >
                    <option value="">-- Sélectionnez un docteur --</option>
                    {doctors.map((doctor) => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.name} ({doctor.speciality})
                      </option>
                    ))}
                  </select>
                  {errors.doctorId && (
                    <div className="invalid-feedback">{errors.doctorId}</div>
                  )}
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Date et Heure</label>
                <input
                  type="datetime-local"
                  className={`form-control ${
                    errors.appointmentDate ? 'is-invalid' : ''
                  }`}
                  value={formData.appointmentDate}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      appointmentDate: e.target.value,
                    })
                  }
                />
                {errors.appointmentDate && (
                  <div className="invalid-feedback">
                    {errors.appointmentDate}
                  </div>
                )}
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">
                  ✅ Réserver
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowForm(false)}
                >
                  ❌ Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading && <div className="spinner-border">Chargement...</div>}

      {!loading && appointments.length === 0 && (
        <div className="alert alert-info">Aucun rendez-vous trouvé</div>
      )}

      {!loading && appointments.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Docteur</th>
                <th>Date</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td>{appointment.id}</td>
                  <td>{getPatientName(appointment.patientId)}</td>
                  <td>{getDoctorName(appointment.doctorId)}</td>
                  <td>{new Date(appointment.appointmentDate).toLocaleString()}</td>
                  <td>
                    <span className="badge bg-info">{appointment.status}</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(appointment.id!)}
                    >
                      🗑️ Annuler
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
