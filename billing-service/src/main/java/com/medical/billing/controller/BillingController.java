package com.medical.billing.controller;

import com.medical.billing.dto.BillDTO;
import com.medical.billing.service.BillingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bills")
@RequiredArgsConstructor
public class BillingController {

    private final BillingService billingService;

    @PostMapping("/generate")
    public ResponseEntity<BillDTO> generateBill(
            @RequestParam Long appointmentId,
            @RequestParam String patientName,
            @RequestParam String doctorName,
            @RequestParam String doctorSpeciality) {
        
        BillDTO bill = billingService.generateBill(appointmentId, patientName, doctorName, doctorSpeciality);
        return ResponseEntity.status(HttpStatus.CREATED).body(bill);
    }

    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Billing Service is running");
    }

}
