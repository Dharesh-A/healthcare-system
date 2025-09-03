package com.healthcare.wellness.repository;

import com.healthcare.wellness.entity.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    List<Enrollment> findByPatientId(Long patientId);
}