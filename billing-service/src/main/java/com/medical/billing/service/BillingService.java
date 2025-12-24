package com.medical.billing.service;

import com.medical.billing.dto.BillDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.concurrent.atomic.AtomicLong;

@Service
@RequiredArgsConstructor
public class BillingService {

    private static final AtomicLong billCounter = new AtomicLong(1000);
    private static final Double BASE_CONSULTATION_PRICE = 500.0; // Prix de base en MAD

    public BillDTO generateBill(Long appointmentId, String patientName, String doctorName, String doctorSpeciality) {
        BillDTO billDTO = new BillDTO();

        billDTO.setBillId(billCounter.incrementAndGet());
        billDTO.setAppointmentId(appointmentId);
        billDTO.setPatientName(patientName);
        billDTO.setDoctorName(doctorName);
        billDTO.setDoctorSpeciality(doctorSpeciality);
        billDTO.setAmount(calculateAmount(doctorSpeciality));
        billDTO.setCurrency("MAD");
        billDTO.setGeneratedDate(LocalDateTime.now());
        billDTO.setStatus("GENERATED");

        return billDTO;
    }

    private Double calculateAmount(String speciality) {
        // Calcul du prix en fonction de la spécialité (en MAD)
        Double multiplier = switch (speciality.toLowerCase()) {
            case "cardiologue" -> 1.5;      // 750 MAD
            case "chirurgien" -> 2.0;       // 1000 MAD
            case "dentiste" -> 1.2;         // 600 MAD
            case "ophtalmologue" -> 1.3;    // 650 MAD
            default -> 1.0;                 // 500 MAD
        };
        return BASE_CONSULTATION_PRICE * multiplier;
    }

}
