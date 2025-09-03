package com.healthcare.gateway;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class GatewayController {

    @Value("${services.user-service.url}")
    private String userServiceUrl;

    @Value("${services.appointment-service.url}")
    private String appointmentServiceUrl;

    @Value("${services.wellness-service.url}")
    private String wellnessServiceUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    // User Service Routes
    @PostMapping("/auth/register")
    public ResponseEntity<?> register(@RequestBody Object request) {
        return restTemplate.postForEntity(userServiceUrl + "/api/users/register", request, Object.class);
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody Object request) {
        return restTemplate.postForEntity(userServiceUrl + "/api/users/login", request, Object.class);
    }

    @GetMapping("/users/{id}")
    public ResponseEntity<?> getUser(@PathVariable Long id) {
        return restTemplate.getForEntity(userServiceUrl + "/api/users/" + id, Object.class);
    }

    @GetMapping("/providers")
    public ResponseEntity<?> getProviders() {
        return restTemplate.getForEntity(userServiceUrl + "/api/users/providers", Object.class);
    }

    // Appointment Service Routes
    @PostMapping("/appointments")
    public ResponseEntity<?> bookAppointment(@RequestBody Object request) {
        return restTemplate.postForEntity(appointmentServiceUrl + "/api/appointments", request, Object.class);
    }

    @GetMapping("/appointments/patient/{patientId}")
    public ResponseEntity<?> getPatientAppointments(@PathVariable Long patientId) {
        return restTemplate.getForEntity(appointmentServiceUrl + "/api/appointments/patient/" + patientId, Object.class);
    }

    @GetMapping("/appointments/provider/{providerId}")
    public ResponseEntity<?> getProviderAppointments(@PathVariable Long providerId) {
        return restTemplate.getForEntity(appointmentServiceUrl + "/api/appointments/provider/" + providerId, Object.class);
    }

    // Wellness Service Routes
    @GetMapping("/services")
    public ResponseEntity<?> getWellnessPrograms() {
        return restTemplate.getForEntity(wellnessServiceUrl + "/api/wellness/programs", Object.class);
    }

    @PostMapping("/services/enroll")
    public ResponseEntity<?> enrollInProgram(@RequestBody Object request) {
        return restTemplate.postForEntity(wellnessServiceUrl + "/api/wellness/enroll", request, Object.class);
    }

    @GetMapping("/services/enrollments/{patientId}")
    public ResponseEntity<?> getPatientEnrollments(@PathVariable Long patientId) {
        return restTemplate.getForEntity(wellnessServiceUrl + "/api/wellness/enrollments/" + patientId, Object.class);
    }

    @GetMapping("/appointments")
    public ResponseEntity<?> getAllAppointments() {
        return restTemplate.getForEntity(appointmentServiceUrl + "/api/appointments", Object.class);
    }

    @PutMapping("/appointments/{id}/status")
    public ResponseEntity<?> updateAppointmentStatus(@PathVariable Long id, @RequestBody Object request) {
        return restTemplate.exchange(appointmentServiceUrl + "/api/appointments/" + id + "/status", 
                org.springframework.http.HttpMethod.PUT, 
                new org.springframework.http.HttpEntity<>(request), Object.class);
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody Object request) {
        return restTemplate.exchange(userServiceUrl + "/api/users/" + id, 
                org.springframework.http.HttpMethod.PUT, 
                new org.springframework.http.HttpEntity<>(request), Object.class);
    }

    // Health Records
    @PostMapping("/health-records")
    public ResponseEntity<?> addHealthRecord(@RequestBody Object request) {
        return restTemplate.postForEntity(userServiceUrl + "/api/users/health-records", request, Object.class);
    }

    @GetMapping("/health-records/patient/{patientId}")
    public ResponseEntity<?> getPatientHealthRecords(@PathVariable Long patientId) {
        return restTemplate.getForEntity(userServiceUrl + "/api/users/health-records/patient/" + patientId, Object.class);
    }

    // Provider Availability
    @PostMapping("/availability")
    public ResponseEntity<?> addAvailability(@RequestBody Object request) {
        return restTemplate.postForEntity(appointmentServiceUrl + "/api/appointments/availability", request, Object.class);
    }

    @GetMapping("/availability/{providerId}")
    public ResponseEntity<?> getProviderAvailability(@PathVariable Long providerId) {
        return restTemplate.getForEntity(appointmentServiceUrl + "/api/appointments/availability/" + providerId, Object.class);
    }

    // Payments
    @PostMapping("/payments")
    public ResponseEntity<?> processPayment(@RequestBody Object request) {
        return restTemplate.postForEntity(wellnessServiceUrl + "/api/wellness/payments", request, Object.class);
    }

    @GetMapping("/payments/{patientId}")
    public ResponseEntity<?> getPatientPayments(@PathVariable Long patientId) {
        return restTemplate.getForEntity(wellnessServiceUrl + "/api/wellness/payments/" + patientId, Object.class);
    }

    // Admin Reports
    @GetMapping("/admin/reports")
    public ResponseEntity<?> getAdminReport() {
        return restTemplate.getForEntity(userServiceUrl + "/api/users/admin/reports", Object.class);
    }

    // Create Admin User
    @PostMapping("/create-admin")
    public ResponseEntity<?> createAdmin() {
        return restTemplate.postForEntity(userServiceUrl + "/api/users/create-admin", null, Object.class);
    }

    // Debug - Get all users
    @GetMapping("/debug/users")
    public ResponseEntity<?> getAllUsers() {
        return restTemplate.getForEntity(userServiceUrl + "/api/users/debug/all", Object.class);
    }
}