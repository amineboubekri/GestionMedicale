import { axiosInstance } from './axiosConfig';
import type { Bill } from '../types';

const BILLING_URL = '/api/bills';

export interface BillingRequest {
  appointmentId: number;
  patientName: string;
  doctorName: string;
  doctorSpeciality: string;
}

export const billingService = {
  // Générer une facture
  generateBill: async (bill: BillingRequest): Promise<Bill> => {
    const response = await axiosInstance.post<Bill>(
      `${BILLING_URL}/generate`,
      null,
      {
        params: {
          appointmentId: bill.appointmentId,
          patientName: bill.patientName,
          doctorName: bill.doctorName,
          doctorSpeciality: bill.doctorSpeciality
        }
      }
    );
    return response.data;
  },

  // Vérifier la santé du service
  healthCheck: async (): Promise<boolean> => {
    try {
      const response = await axiosInstance.get(`${BILLING_URL}/health`);
      return response.status === 200;
    } catch {
      return false;
    }
  },
};
