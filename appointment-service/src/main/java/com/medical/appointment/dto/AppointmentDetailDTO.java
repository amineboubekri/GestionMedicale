package com.medical.appointment.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AppointmentDetailDTO {

    private Long appointmentId;
    private PatientInfoDTO patient;
    private DoctorInfoDTO doctor;
    private LocalDateTime appointmentDate;
    private String status;

}
