// Types et Interfaces pour la plateforme médicale

export interface Patient {
  id?: number;
  name: string;
  email: string;
  age: number;
}

export interface Doctor {
  id?: number;
  name: string;
  speciality: string;
  email: string;
}

export interface Appointment {
  id?: number;
  patientId: number;
  doctorId: number;
  appointmentDate: string; // ISO 8601 format: 2025-12-24T14:30:00
  status: string;
}

export interface AppointmentDetail extends Appointment {
  patientInfo?: Patient;
  doctorInfo?: Doctor;
}

export interface Bill {
  billId?: number;
  appointmentId: number;
  patientName: string;
  doctorName: string;
  doctorSpeciality: string;
  amount: number;
  currency: string;
  generatedDate?: string;
  status: string;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface ApiError {
  status: number;
  message: string;
  details?: string;
}
