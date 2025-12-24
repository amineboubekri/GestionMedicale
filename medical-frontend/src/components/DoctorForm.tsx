import { useState } from 'react';
import type { Doctor } from '../types';

interface DoctorFormProps {
  doctor: Doctor | null;
  onSubmit: (data: Doctor) => void;
  onCancel: () => void;
}

const SPECIALITIES = [
  'Cardiologue',
  'Chirurgien',
  'Dentiste',
  'Ophtalmologue',
  'Dermatologue',
  'Médecin Généraliste',
  'Pneumologue',
  'Gastroentérologue',
];

export default function DoctorForm({
  doctor,
  onSubmit,
  onCancel,
}: DoctorFormProps) {
  const [formData, setFormData] = useState<Doctor>(
    doctor || {
      name: '',
      email: '',
      speciality: '',
    }
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Le nom est obligatoire';
    }
    if (!formData.email.trim()) {
      newErrors.email = "L'email est obligatoire";
    } else if (!formData.email.includes('@')) {
      newErrors.email = "L'email est invalide";
    }
    if (!formData.speciality.trim()) {
      newErrors.speciality = 'La spécialité est obligatoire';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-header bg-primary text-white">
        <h5>{doctor ? '✏️ Éditer Docteur' : '➕ Ajouter Docteur'}</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nom</label>
            <input
              type="text"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Entrez le nom du docteur"
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="Entrez l'email du docteur"
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Spécialité</label>
            <select
              className={`form-control ${errors.speciality ? 'is-invalid' : ''}`}
              value={formData.speciality}
              onChange={(e) =>
                setFormData({ ...formData, speciality: e.target.value })
              }
            >
              <option value="">-- Sélectionnez une spécialité --</option>
              {SPECIALITIES.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
            {errors.speciality && (
              <div className="invalid-feedback">{errors.speciality}</div>
            )}
          </div>

          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-success">
              ✅ Enregistrer
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              ❌ Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
