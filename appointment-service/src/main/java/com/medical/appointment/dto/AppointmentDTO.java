package com.medical.appointment.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AppointmentDTO {

    private Long id;

    @NotNull(message = "L'ID du patient est obligatoire")
    private Long patientId;

    @NotNull(message = "L'ID du docteur est obligatoire")
    private Long doctorId;

    @NotNull(message = "La date du rendez-vous est obligatoire")
    private LocalDateTime appointmentDate;

    private String status;

}
