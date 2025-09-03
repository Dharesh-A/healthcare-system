package com.healthcare.user.controller;

import com.healthcare.user.entity.HealthRecord;
import com.healthcare.user.entity.User;
import com.healthcare.user.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> register(@RequestBody com.healthcare.user.dto.RegisterRequest request) {
        return ResponseEntity.ok(userService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginRequest) {
        return ResponseEntity.ok(userService.login(loginRequest.getEmail(), loginRequest.getPassword()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getUser(@PathVariable Long id) {
        return ResponseEntity.ok(userService.findById(id));
    }

    @GetMapping("/providers")
    public ResponseEntity<List<User>> getProviders() {
        return ResponseEntity.ok(userService.findProviders());
    }

    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User user) {
        return ResponseEntity.ok(userService.updateUser(id, user));
    }

    @PostMapping("/health-records")
    public ResponseEntity<HealthRecord> addHealthRecord(@RequestBody HealthRecord healthRecord) {
        return ResponseEntity.ok(userService.addHealthRecord(healthRecord));
    }

    @GetMapping("/health-records/patient/{patientId}")
    public ResponseEntity<List<HealthRecord>> getPatientHealthRecords(@PathVariable Long patientId) {
        return ResponseEntity.ok(userService.getPatientHealthRecords(patientId));
    }

    @GetMapping("/health-records/provider/{providerId}")
    public ResponseEntity<List<HealthRecord>> getProviderHealthRecords(@PathVariable Long providerId) {
        return ResponseEntity.ok(userService.getProviderHealthRecords(providerId));
    }

    @GetMapping("/admin/reports")
    public ResponseEntity<com.healthcare.user.dto.AdminReport> getAdminReport() {
        return ResponseEntity.ok(userService.generateAdminReport());
    }

    @PostMapping("/create-admin")
    public ResponseEntity<Map<String, String>> createAdmin() {
        return ResponseEntity.ok(userService.createAdminUser());
    }

    @GetMapping("/debug/all")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }
}