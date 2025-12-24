package com.medical.appointment.fallback;

import com.medical.appointment.client.PatientServiceClient;
import com.medical.appointment.dto.PatientInfoDTO;
import org.springframework.stereotype.Component;

@Component
public class PatientServiceFallback implements PatientServiceClient {

    @Override
    public PatientInfoDTO getPatientById(Long id) {
        PatientInfoDTO fallbackPatient = new PatientInfoDTO();
        fallbackPatient.setId(id);
        fallbackPatient.setName("Patient non disponible");
        fallbackPatient.setEmail("unavailable@medical.com");
        fallbackPatient.setAge(0);
        return fallbackPatient;
    }

    @Override
    public Boolean checkPatientExists(Long id) {
        return false;
    }

}
