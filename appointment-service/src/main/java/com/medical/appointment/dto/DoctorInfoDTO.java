package com.medical.appointment.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DoctorInfoDTO {
    private Long id;
    private String name;
    private String speciality;
    private String email;
}
