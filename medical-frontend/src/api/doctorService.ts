import { axiosInstance } from './axiosConfig';
import type { Doctor } from '../types';

const DOCTORS_URL = '/api/doctors';

export const doctorService = {
  // Récupérer tous les docteurs
  getAll: async (): Promise<Doctor[]> => {
    const response = await axiosInstance.get<Doctor[]>(DOCTORS_URL);
    return response.data;
  },

  // Récupérer un docteur par ID
  getById: async (id: number): Promise<Doctor> => {
    const response = await axiosInstance.get<Doctor>(`${DOCTORS_URL}/${id}`);
    return response.data;
  },

  // Créer un nouveau docteur
  create: async (doctor: Doctor): Promise<Doctor> => {
    const response = await axiosInstance.post<Doctor>(DOCTORS_URL, doctor);
    return response.data;
  },

  // Mettre à jour un docteur
  update: async (id: number, doctor: Doctor): Promise<Doctor> => {
    const response = await axiosInstance.put<Doctor>(
      `${DOCTORS_URL}/${id}`,
      doctor
    );
    return response.data;
  },

  // Supprimer un docteur
  delete: async (id: number): Promise<void> => {
    await axiosInstance.delete(`${DOCTORS_URL}/${id}`);
  },

  // Vérifier l'existence d'un docteur
  checkExists: async (id: number): Promise<boolean> => {
    try {
      const response = await axiosInstance.get<boolean>(
        `${DOCTORS_URL}/${id}/exists`
      );
      return response.data;
    } catch {
      return false;
    }
  },
};
