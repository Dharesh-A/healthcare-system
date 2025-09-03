package com.healthcare.wellness.service;

import com.healthcare.wellness.entity.Enrollment;
import com.healthcare.wellness.entity.Payment;
import com.healthcare.wellness.entity.WellnessProgram;
import com.healthcare.wellness.repository.EnrollmentRepository;
import com.healthcare.wellness.repository.PaymentRepository;
import com.healthcare.wellness.repository.WellnessProgramRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class WellnessService {

    @Autowired
    private WellnessProgramRepository programRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    public List<WellnessProgram> getAllPrograms() {
        return programRepository.findAll();
    }

    public Enrollment enroll(com.healthcare.wellness.dto.EnrollmentRequest request) {
        WellnessProgram program = programRepository.findById(request.getServiceId())
                .orElseThrow(() -> new RuntimeException("Program not found"));
        
        Enrollment enrollment = new Enrollment();
        enrollment.setPatientId(request.getPatientId());
        enrollment.setProgramId(request.getServiceId());
        enrollment.setStartDate(LocalDate.now());
        enrollment.setEndDate(LocalDate.now().plusDays(program.getDuration()));
        return enrollmentRepository.save(enrollment);
    }

    public List<Enrollment> getPatientEnrollments(Long patientId) {
        return enrollmentRepository.findByPatientId(patientId);
    }

    public Payment processPayment(com.healthcare.wellness.dto.PaymentRequest request) {
        Payment payment = new Payment();
        payment.setPatientId(request.getPatientId());
        payment.setAppointmentId(request.getAppointmentId());
        payment.setServiceId(request.getServiceId());
        payment.setAmount(request.getAmount());
        payment.setTransactionId("TXN-" + UUID.randomUUID().toString().substring(0, 8));
        payment.setPaymentStatus(Payment.PaymentStatus.SUCCESS);
        return paymentRepository.save(payment);
    }

    public List<Payment> getPatientPayments(Long patientId) {
        return paymentRepository.findByPatientId(patientId);
    }
}