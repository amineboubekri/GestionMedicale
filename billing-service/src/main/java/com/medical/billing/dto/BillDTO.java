package com.medical.billing.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BillDTO {

    private Long billId;
    private Long appointmentId;
    private String patientName;
    private String doctorName;
    private String doctorSpeciality;
    private LocalDateTime appointmentDate;
    private Double amount;
    private String currency;
    private LocalDateTime generatedDate;
    private String status;

}
