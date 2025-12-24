import { useState } from 'react';
import type { Patient } from '../types';

interface PatientFormProps {
  patient: Patient | null;
  onSubmit: (data: Patient) => void;
  onCancel: () => void;
}

export default function PatientForm({
  patient,
  onSubmit,
  onCancel,
}: PatientFormProps) {
  const [formData, setFormData] = useState<Patient>(
    patient || {
      name: '',
      email: '',
      age: 0,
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
    if (formData.age <= 0) {
      newErrors.age = "L'âge doit être positif";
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
        <h5>{patient ? '✏️ Éditer Patient' : '➕ Ajouter Patient'}</h5>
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
              placeholder="Entrez le nom du patient"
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
              placeholder="Entrez l'email du patient"
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Âge</label>
            <input
              type="number"
              className={`form-control ${errors.age ? 'is-invalid' : ''}`}
              value={formData.age}
              onChange={(e) =>
                setFormData({ ...formData, age: parseInt(e.target.value) || 0 })
              }
              placeholder="Entrez l'âge du patient"
              min="0"
              max="150"
            />
            {errors.age && <div className="invalid-feedback">{errors.age}</div>}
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
