package com.medical.appointment.fallback;

import com.medical.appointment.client.DoctorServiceClient;
import com.medical.appointment.dto.DoctorInfoDTO;
import org.springframework.stereotype.Component;

@Component
public class DoctorServiceFallback implements DoctorServiceClient {

    @Override
    public DoctorInfoDTO getDoctorById(Long id) {
        DoctorInfoDTO fallbackDoctor = new DoctorInfoDTO();
        fallbackDoctor.setId(id);
        fallbackDoctor.setName("Docteur non disponible");
        fallbackDoctor.setSpeciality("Non spécifié");
        fallbackDoctor.setEmail("unavailable@medical.com");
        return fallbackDoctor;
    }

    @Override
    public Boolean checkDoctorExists(Long id) {
        return false;
    }

}
