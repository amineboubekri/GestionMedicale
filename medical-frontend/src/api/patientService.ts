import { axiosInstance } from './axiosConfig';
import type { Patient } from '../types';

const PATIENTS_URL = '/api/patients';

export const patientService = {
  // Récupérer tous les patients
  getAll: async (): Promise<Patient[]> => {
    const response = await axiosInstance.get<Patient[]>(PATIENTS_URL);
    return response.data;
  },

  // Récupérer un patient par ID
  getById: async (id: number): Promise<Patient> => {
    const response = await axiosInstance.get<Patient>(`${PATIENTS_URL}/${id}`);
    return response.data;
  },

  // Créer un nouveau patient
  create: async (patient: Patient): Promise<Patient> => {
    const response = await axiosInstance.post<Patient>(PATIENTS_URL, patient);
    return response.data;
  },

  // Mettre à jour un patient
  update: async (id: number, patient: Patient): Promise<Patient> => {
    const response = await axiosInstance.put<Patient>(
      `${PATIENTS_URL}/${id}`,
      patient
    );
    return response.data;
  },

  // Supprimer un patient
  delete: async (id: number): Promise<void> => {
    await axiosInstance.delete(`${PATIENTS_URL}/${id}`);
  },

  // Vérifier l'existence d'un patient
  checkExists: async (id: number): Promise<boolean> => {
    try {
      const response = await axiosInstance.get<boolean>(
        `${PATIENTS_URL}/${id}/exists`
      );
      return response.data;
    } catch {
      return false;
    }
  },
};
