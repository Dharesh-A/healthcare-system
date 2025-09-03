package com.healthcare.wellness.repository;

import com.healthcare.wellness.entity.WellnessProgram;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WellnessProgramRepository extends JpaRepository<WellnessProgram, Long> {
}