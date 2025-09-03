package com.healthcare.user.config;

import com.healthcare.user.entity.User;
import com.healthcare.user.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        System.out.println("DataInitializer running... Current user count: " + userRepository.count());
        
        // Always ensure admin exists
        if (!userRepository.findByEmail("admin@healthcare.com").isPresent()) {
            User admin = new User();
            admin.setName("System Administrator");
            admin.setEmail("admin@healthcare.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setPhone("555-0001");
            admin.setRole(User.Role.ADMIN);
            userRepository.save(admin);
            System.out.println("✅ Admin user created: admin@healthcare.com / admin123");
        }
        
        if (userRepository.count() <= 1) {
            System.out.println("Creating initial users...");

            User doctor1 = new User();
            doctor1.setName("Dr. John Smith");
            doctor1.setEmail("john.smith@hospital.com");
            doctor1.setPassword(passwordEncoder.encode("password123"));
            doctor1.setSpecialization("Cardiology");
            doctor1.setPhone("555-0101");
            doctor1.setRole(User.Role.DOCTOR);
            userRepository.save(doctor1);

            User doctor2 = new User();
            doctor2.setName("Dr. Sarah Johnson");
            doctor2.setEmail("sarah.johnson@hospital.com");
            doctor2.setPassword(passwordEncoder.encode("password123"));
            doctor2.setSpecialization("Dermatology");
            doctor2.setPhone("555-0102");
            doctor2.setRole(User.Role.DOCTOR);
            userRepository.save(doctor2);

            User wellness1 = new User();
            wellness1.setName("Mike Wilson");
            wellness1.setEmail("mike.wilson@wellness.com");
            wellness1.setPassword(passwordEncoder.encode("password123"));
            wellness1.setSpecialization("Fitness Training");
            wellness1.setPhone("555-0201");
            wellness1.setRole(User.Role.WELLNESS_PROVIDER);
            userRepository.save(wellness1);


            
            System.out.println("✅ Initial users created successfully!");
        } else {
            System.out.println("Users already exist, skipping initialization.");
        }
    }
}