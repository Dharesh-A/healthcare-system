package com.healthcare.user.service;

import com.healthcare.user.config.JwtUtil;
import com.healthcare.user.entity.HealthRecord;
import com.healthcare.user.entity.User;
import com.healthcare.user.repository.HealthRecordRepository;
import com.healthcare.user.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private HealthRecordRepository healthRecordRepository;

    @Autowired
    private JwtUtil jwtUtil;

    public Map<String, String> register(com.healthcare.user.dto.RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        // Block admin registration
        if ("ADMIN".equals(request.getUserType())) {
            throw new RuntimeException("Admin registration not allowed");
        }
        
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());
        user.setSpecialization(request.getSpecialization());
        
        if ("PATIENT".equals(request.getUserType())) {
            user.setRole(User.Role.PATIENT);
        } else if ("DOCTOR".equals(request.getUserType())) {
            user.setRole(User.Role.DOCTOR);
        } else if ("WELLNESS_PROVIDER".equals(request.getUserType())) {
            user.setRole(User.Role.WELLNESS_PROVIDER);
        } else {
            user.setRole(User.Role.PATIENT);
        }
        
        userRepository.save(user);
        return Map.of("message", "User registered successfully");
    }

    public Map<String, Object> login(String email, String password) {
        System.out.println("Login attempt for email: " + email);
        
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> {
                    System.out.println("User not found for email: " + email);
                    return new RuntimeException("Invalid credentials");
                });
        
        System.out.println("User found: " + user.getName() + ", Role: " + user.getRole());
        
        if (!passwordEncoder.matches(password, user.getPassword())) {
            System.out.println("Password mismatch for user: " + email);
            throw new RuntimeException("Invalid credentials");
        }

        String token = jwtUtil.generateToken(user.getId(), user.getEmail(), user.getRole().toString());
        
        System.out.println("Login successful for: " + email);
        return Map.of(
            "id", user.getId(),
            "name", user.getName(),
            "email", user.getEmail(),
            "role", user.getRole().toString(),
            "token", "Bearer " + token,
            "type", "Bearer"
        );
    }

    public User findById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public List<User> findProviders() {
        return userRepository.findByRoleIn(List.of(User.Role.DOCTOR, User.Role.WELLNESS_PROVIDER));
    }

    public User updateUser(Long id, User userDetails) {
        User user = findById(id);
        user.setName(userDetails.getName());
        user.setPhone(userDetails.getPhone());
        user.setAddress(userDetails.getAddress());
        user.setDob(userDetails.getDob());
        user.setGender(userDetails.getGender());
        return userRepository.save(user);
    }

    public HealthRecord addHealthRecord(HealthRecord healthRecord) {
        healthRecord.setVisitDate(LocalDateTime.now());
        return healthRecordRepository.save(healthRecord);
    }

    public List<HealthRecord> getPatientHealthRecords(Long patientId) {
        return healthRecordRepository.findByPatientId(patientId);
    }

    public List<HealthRecord> getProviderHealthRecords(Long providerId) {
        return healthRecordRepository.findByProviderId(providerId);
    }

    public com.healthcare.user.dto.AdminReport generateAdminReport() {
        com.healthcare.user.dto.AdminReport report = new com.healthcare.user.dto.AdminReport();
        
        // Count users by role
        long totalPatients = userRepository.countByRole(User.Role.PATIENT);
        long totalDoctors = userRepository.countByRole(User.Role.DOCTOR);
        long totalWellnessProviders = userRepository.countByRole(User.Role.WELLNESS_PROVIDER);
        
        report.setTotalPatients(totalPatients);
        report.setTotalProviders(totalDoctors + totalWellnessProviders);
        
        Map<String, Long> usersByRole = Map.of(
            "PATIENT", totalPatients,
            "DOCTOR", totalDoctors,
            "WELLNESS_PROVIDER", totalWellnessProviders
        );
        report.setUsersByRole(usersByRole);
        
        return report;
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public Map<String, String> createAdminUser() {
        // Check if admin already exists
        if (userRepository.findByEmail("admin@healthcare.com").isPresent()) {
            return Map.of("message", "Admin user already exists");
        }
        
        User admin = new User();
        admin.setName("System Administrator");
        admin.setEmail("admin@healthcare.com");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setPhone("555-0001");
        admin.setRole(User.Role.ADMIN);
        userRepository.save(admin);
        
        return Map.of("message", "Admin user created successfully");
    }
}