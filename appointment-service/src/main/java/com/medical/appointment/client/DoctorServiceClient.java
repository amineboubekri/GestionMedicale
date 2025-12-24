package com.medical.appointment.client;

import com.medical.appointment.dto.DoctorInfoDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "doctor-service")
public interface DoctorServiceClient {

    @GetMapping("/api/doctors/{id}")
    DoctorInfoDTO getDoctorById(@PathVariable Long id);

    @GetMapping("/api/doctors/{id}/exists")
    Boolean checkDoctorExists(@PathVariable Long id);

}
