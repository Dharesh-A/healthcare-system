package com.healthcare.appointment.repository;

import com.healthcare.appointment.entity.Availability;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface AvailabilityRepository extends JpaRepository<Availability, Long> {
    List<Availability> findByProviderId(Long providerId);
    List<Availability> findByProviderIdAndAvailableDate(Long providerId, LocalDate date);
    List<Availability> findByProviderIdAndIsAvailable(Long providerId, Boolean isAvailable);
}