package com.healthcare.wellness.controller;

import com.healthcare.wellness.entity.Enrollment;
import com.healthcare.wellness.entity.Payment;
import com.healthcare.wellness.entity.WellnessProgram;
import com.healthcare.wellness.service.WellnessService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/wellness")
@CrossOrigin(origins = "*")
public class WellnessController {

    @Autowired
    private WellnessService wellnessService;

    @GetMapping("/programs")
    public ResponseEntity<List<WellnessProgram>> getAllPrograms() {
        return ResponseEntity.ok(wellnessService.getAllPrograms());
    }

    @PostMapping("/enroll")
    public ResponseEntity<Enrollment> enroll(@RequestBody com.healthcare.wellness.dto.EnrollmentRequest request) {
        return ResponseEntity.ok(wellnessService.enroll(request));
    }

    @GetMapping("/enrollments/{patientId}")
    public ResponseEntity<List<Enrollment>> getPatientEnrollments(@PathVariable Long patientId) {
        return ResponseEntity.ok(wellnessService.getPatientEnrollments(patientId));
    }

    @PostMapping("/payments")
    public ResponseEntity<Payment> processPayment(@RequestBody com.healthcare.wellness.dto.PaymentRequest request) {
        return ResponseEntity.ok(wellnessService.processPayment(request));
    }

    @GetMapping("/payments/{patientId}")
    public ResponseEntity<List<Payment>> getPatientPayments(@PathVariable Long patientId) {
        return ResponseEntity.ok(wellnessService.getPatientPayments(patientId));
    }
}