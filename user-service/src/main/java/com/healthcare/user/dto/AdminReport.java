package com.healthcare.user.dto;

import java.util.Map;

public class AdminReport {
    private Long totalPatients;
    private Long totalProviders;
    private Long totalAppointments;
    private Long totalEnrollments;
    private Map<String, Long> appointmentsByStatus;
    private Map<String, Long> usersByRole;

    // Getters and Setters
    public Long getTotalPatients() { return totalPatients; }
    public void setTotalPatients(Long totalPatients) { this.totalPatients = totalPatients; }

    public Long getTotalProviders() { return totalProviders; }
    public void setTotalProviders(Long totalProviders) { this.totalProviders = totalProviders; }

    public Long getTotalAppointments() { return totalAppointments; }
    public void setTotalAppointments(Long totalAppointments) { this.totalAppointments = totalAppointments; }

    public Long getTotalEnrollments() { return totalEnrollments; }
    public void setTotalEnrollments(Long totalEnrollments) { this.totalEnrollments = totalEnrollments; }

    public Map<String, Long> getAppointmentsByStatus() { return appointmentsByStatus; }
    public void setAppointmentsByStatus(Map<String, Long> appointmentsByStatus) { this.appointmentsByStatus = appointmentsByStatus; }

    public Map<String, Long> getUsersByRole() { return usersByRole; }
    public void setUsersByRole(Map<String, Long> usersByRole) { this.usersByRole = usersByRole; }
}