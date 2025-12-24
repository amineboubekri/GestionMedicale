import { useEffect, useState } from 'react';
import { useApi } from '../hooks/useApi';
import { billingService } from '../api/billingService';
import type { BillingRequest } from '../api/billingService';
import { appointmentService } from '../api/appointmentService';
import { patientService } from '../api/patientService';
import { doctorService } from '../api/doctorService';
import type { Bill, AppointmentDetail, Patient, Doctor } from '../types';

export default function Billing() {
  const [appointments, setAppointments] = useState<AppointmentDetail[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [generatedBills, setGeneratedBills] = useState<Bill[]>([]);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string>('');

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

  const handleGenerateBill = async () => {
    if (!selectedAppointmentId) {
      alert('Veuillez sélectionner un rendez-vous');
      return;
    }

    try {
      const appointmentId = parseInt(selectedAppointmentId);
      const appointment = appointments.find(
        (a) => a.id === appointmentId
      );

      if (!appointment) {
        alert('Rendez-vous non trouvé');
        return;
      }

      const patient = patients.find(
        (p) => p.id === appointment.patientId
      );
      const doctor = doctors.find(
        (d) => d.id === appointment.doctorId
      );

      if (!patient || !doctor) {
        alert('Patient ou docteur non trouvé');
        return;
      }

      const billRequest: BillingRequest = {
        appointmentId,
        patientName: patient.name,
        doctorName: doctor.name,
        doctorSpeciality: doctor.speciality,
      };

      const bill = await execute(
        billingService.generateBill(billRequest)
      );

      if (bill) {
        setGeneratedBills([...generatedBills, bill]);
        setSelectedAppointmentId('');
      }
    } catch {
      // Error handled by hook
    }
  };

  const handlePrintBill = (bill: Bill) => {
    const printWindow = window.open('', '_blank', 'width=800,height=600');
    if (!printWindow) return;

    const printContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Facture ${bill.billId}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            padding: 40px;
            line-height: 1.6;
            color: #333;
          }
          .invoice-header {
            text-align: center;
            border-bottom: 3px solid #2563eb;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .invoice-header h1 {
            color: #2563eb;
            font-size: 28px;
            margin-bottom: 5px;
          }
          .invoice-header p {
            color: #666;
            font-size: 14px;
          }
          .invoice-details {
            display: flex;
            justify-content: space-between;
            margin-bottom: 30px;
          }
          .invoice-section {
            background: #f8fafc;
            padding: 15px;
            border-radius: 8px;
            flex: 1;
            margin: 0 5px;
          }
          .invoice-section h3 {
            color: #2563eb;
            font-size: 14px;
            margin-bottom: 10px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          .invoice-section p {
            margin: 5px 0;
            font-size: 14px;
          }
          .invoice-section strong {
            color: #0f172a;
          }
          .invoice-items {
            margin: 30px 0;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            overflow: hidden;
          }
          .invoice-items table {
            width: 100%;
            border-collapse: collapse;
          }
          .invoice-items th {
            background: #2563eb;
            color: white;
            padding: 12px;
            text-align: left;
            font-size: 13px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          .invoice-items td {
            padding: 12px;
            border-bottom: 1px solid #e2e8f0;
          }
          .invoice-total {
            margin-top: 30px;
            text-align: right;
          }
          .invoice-total-box {
            display: inline-block;
            background: #eef2ff;
            padding: 20px 30px;
            border-radius: 8px;
            border: 2px solid #2563eb;
          }
          .invoice-total-box p {
            font-size: 16px;
            margin: 5px 0;
          }
          .invoice-total-box .total-amount {
            font-size: 28px;
            color: #2563eb;
            font-weight: bold;
            margin-top: 10px;
          }
          .invoice-footer {
            margin-top: 50px;
            padding-top: 20px;
            border-top: 1px solid #e2e8f0;
            text-align: center;
            color: #666;
            font-size: 12px;
          }
          @media print {
            body { padding: 20px; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="invoice-header">
          <h1>🏥 FACTURE MÉDICALE</h1>
          <p>Système de Gestion Clinique</p>
        </div>

        <div class="invoice-details">
          <div class="invoice-section">
            <h3>Informations Facture</h3>
            <p><strong>N° Facture:</strong> ${bill.billId}</p>
            <p><strong>Date d'émission:</strong> ${new Date(bill.generatedDate || '').toLocaleDateString('fr-FR')}</p>
            <p><strong>Statut:</strong> ${bill.status}</p>
          </div>

          <div class="invoice-section">
            <h3>Patient</h3>
            <p><strong>Nom:</strong> ${bill.patientName}</p>
          </div>

          <div class="invoice-section">
            <h3>Médecin</h3>
            <p><strong>Nom:</strong> Dr. ${bill.doctorName}</p>
            <p><strong>Spécialité:</strong> ${bill.doctorSpeciality}</p>
          </div>
        </div>

        <div class="invoice-items">
          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th>Spécialité</th>
                <th style="text-align: right;">Montant</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Consultation médicale</td>
                <td>${bill.doctorSpeciality}</td>
                <td style="text-align: right; font-weight: bold;">${bill.amount} ${bill.currency}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="invoice-total">
          <div class="invoice-total-box">
            <p><strong>Montant Total</strong></p>
            <div class="total-amount">${bill.amount} ${bill.currency}</div>
          </div>
        </div>

        <div class="invoice-footer">
          <p>Merci pour votre confiance</p>
          <p>Document généré le ${new Date().toLocaleDateString('fr-FR')} à ${new Date().toLocaleTimeString('fr-FR')}</p>
        </div>

        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 250);
          };
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(printContent);
    printWindow.document.close();
  };

  return (
    <div>
      <h1>💰 Facturation</h1>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row mt-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <h5>📅 Générer une Facture</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Sélectionnez un Rendez-vous</label>
                <select
                  className="form-control"
                  value={selectedAppointmentId}
                  onChange={(e) => setSelectedAppointmentId(e.target.value)}
                >
                  <option value="">-- Choisissez un rendez-vous --</option>
                  {appointments.map((appointment) => {
                    const patient = patients.find(
                      (p) => p.id === appointment.patientId
                    );
                    const doctor = doctors.find(
                      (d) => d.id === appointment.doctorId
                    );
                    return (
                      <option
                        key={appointment.id}
                        value={appointment.id}
                      >
                        {patient?.name} - {doctor?.name} (
                        {new Date(
                          appointment.appointmentDate
                        ).toLocaleDateString()})
                      </option>
                    );
                  })}
                </select>
              </div>

              <button
                className="btn btn-success w-100"
                onClick={handleGenerateBill}
                disabled={loading || !selectedAppointmentId}
              >
                {loading ? '⏳ Génération...' : '💳 Générer Facture'}
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-header bg-info text-white">
              <h5>📊 Statistiques</h5>
            </div>
            <div className="card-body">
              <p>
                <strong>Total rendez-vous:</strong> {appointments.length}
              </p>
              <p>
                <strong>Factures générées:</strong> {generatedBills.length}
              </p>
              <p>
                <strong>Montant total:</strong>
                {generatedBills.reduce((sum, bill) => sum + bill.amount, 0).toFixed(
                  2
                )}{' '}
                MAD
              </p>
            </div>
          </div>
        </div>
      </div>

      {generatedBills.length > 0 && (
        <div className="mt-4">
          <h3>📋 Factures Générées</h3>
          <div className="table-responsive">
            <table className="table table-striped">
              <thead className="table-dark">
                <tr>
                  <th>ID Facture</th>
                  <th>Patient</th>
                  <th>Docteur</th>
                  <th>Spécialité</th>
                  <th>Montant</th>
                  <th>Date</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {generatedBills.map((bill) => (
                  <tr key={bill.billId}>
                    <td>{bill.billId}</td>
                    <td>{bill.patientName}</td>
                    <td>{bill.doctorName}</td>
                    <td>{bill.doctorSpeciality}</td>
                    <td className="fw-bold">{bill.amount} {bill.currency}</td>
                    <td>
                      {new Date(bill.generatedDate || '').toLocaleDateString()}
                    </td>
                    <td>
                      <span className="badge bg-success">{bill.status}</span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => handlePrintBill(bill)}
                        title="Imprimer la facture"
                      >
                        🖨️ Imprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
