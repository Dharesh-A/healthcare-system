package com.healthcare.appointment.dto;

import com.healthcare.appointment.entity.Appointment;

public class StatusUpdateRequest {
    private Appointment.Status status;

    public Appointment.Status getStatus() { return status; }
    public void setStatus(Appointment.Status status) { this.status = status; }
}