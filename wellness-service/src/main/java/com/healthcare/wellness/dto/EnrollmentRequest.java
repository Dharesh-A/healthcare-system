package com.healthcare.wellness.dto;

public class EnrollmentRequest {
    private Long patientId;
    private Long serviceId;

    public Long getPatientId() { return patientId; }
    public void setPatientId(Long patientId) { this.patientId = patientId; }

    public Long getServiceId() { return serviceId; }
    public void setServiceId(Long serviceId) { this.serviceId = serviceId; }
}