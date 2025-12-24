package com.medical.appointment.client;

import com.medical.appointment.dto.PatientInfoDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "patient-service")
public interface PatientServiceClient {

    @GetMapping("/api/patients/{id}")
    PatientInfoDTO getPatientById(@PathVariable Long id);

    @GetMapping("/api/patients/{id}/exists")
    Boolean checkPatientExists(@PathVariable Long id);

}
