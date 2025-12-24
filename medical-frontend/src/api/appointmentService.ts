import { axiosInstance } from './axiosConfig';
import type { Appointment, AppointmentDetail } from '../types';

const APPOINTMENTS_URL = '/api/appointments';

export const appointmentService = {
  // Récupérer tous les rendez-vous
  getAll: async (): Promise<Appointment[]> => {
    const response = await axiosInstance.get<Appointment[]>(APPOINTMENTS_URL);
    return response.data;
  },

  // Récupérer un rendez-vous par ID
  getById: async (id: number): Promise<Appointment> => {
    const response = await axiosInstance.get<Appointment>(
      `${APPOINTMENTS_URL}/${id}`
    );
    return response.data;
  },

  // Récupérer un rendez-vous avec les détails patient et docteur
  getDetailById: async (id: number): Promise<AppointmentDetail> => {
    const response = await axiosInstance.get<AppointmentDetail>(
      `${APPOINTMENTS_URL}/${id}/details`
    );
    return response.data;
  },

  // Créer un nouveau rendez-vous
  create: async (appointment: Appointment): Promise<Appointment> => {
    const response = await axiosInstance.post<Appointment>(
      APPOINTMENTS_URL,
      appointment
    );
    return response.data;
  },

  // Mettre à jour un rendez-vous
  update: async (id: number, appointment: Appointment): Promise<Appointment> => {
    const response = await axiosInstance.put<Appointment>(
      `${APPOINTMENTS_URL}/${id}`,
      appointment
    );
    return response.data;
  },

  // Supprimer un rendez-vous
  delete: async (id: number): Promise<void> => {
    await axiosInstance.delete(`${APPOINTMENTS_URL}/${id}`);
  },

  // Récupérer les rendez-vous d'un patient
  getByPatientId: async (patientId: number): Promise<Appointment[]> => {
    const response = await axiosInstance.get<Appointment[]>(
      `${APPOINTMENTS_URL}/patient/${patientId}`
    );
    return response.data;
  },

  // Récupérer les rendez-vous d'un docteur
  getByDoctorId: async (doctorId: number): Promise<Appointment[]> => {
    const response = await axiosInstance.get<Appointment[]>(
      `${APPOINTMENTS_URL}/doctor/${doctorId}`
    );
    return response.data;
  },
};
