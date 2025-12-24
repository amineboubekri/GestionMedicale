package com.medical.appointment.service;

import com.medical.appointment.client.DoctorServiceClient;
import com.medical.appointment.client.PatientServiceClient;
import com.medical.appointment.dto.AppointmentDTO;
import com.medical.appointment.dto.AppointmentDetailDTO;
import com.medical.appointment.dto.DoctorInfoDTO;
import com.medical.appointment.dto.PatientInfoDTO;
import com.medical.appointment.entity.Appointment;
import com.medical.appointment.repository.AppointmentRepository;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientServiceClient patientServiceClient;
    private final DoctorServiceClient doctorServiceClient;

    @CircuitBreaker(name = "patient-service", fallbackMethod = "createAppointmentFallback")
    public AppointmentDTO createAppointment(AppointmentDTO appointmentDTO) {
        // Vérifier l'existence du patient via Feign avec circuit breaker
        Boolean patientExists = patientServiceClient.checkPatientExists(appointmentDTO.getPatientId());
        if (!patientExists) {
            throw new RuntimeException("Patient non trouvé avec l'ID: " + appointmentDTO.getPatientId());
        }

        // Vérifier l'existence du docteur via Feign avec circuit breaker
        Boolean doctorExists = doctorServiceClient.checkDoctorExists(appointmentDTO.getDoctorId());
        if (!doctorExists) {
            throw new RuntimeException("Docteur non trouvé avec l'ID: " + appointmentDTO.getDoctorId());
        }

        Appointment appointment = new Appointment();
        appointment.setPatientId(appointmentDTO.getPatientId());
        appointment.setDoctorId(appointmentDTO.getDoctorId());
        appointment.setAppointmentDate(appointmentDTO.getAppointmentDate());
        appointment.setStatus("SCHEDULED");

        Appointment savedAppointment = appointmentRepository.save(appointment);
        return convertToDTO(savedAppointment);
    }

    // Fallback method pour le circuit breaker
    public AppointmentDTO createAppointmentFallback(AppointmentDTO appointmentDTO, Exception ex) {
        throw new RuntimeException("Service Patient indisponible. Impossible de créer le rendez-vous. Détail: " + ex.getMessage());
    }

    public AppointmentDetailDTO getAppointmentDetailWithInfo(Long appointmentId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Rendez-vous non trouvé avec l'ID: " + appointmentId));

        // Récupérer les informations du patient et du docteur
        PatientInfoDTO patientInfo = getPatientInfoWithFallback(appointment.getPatientId());
        DoctorInfoDTO doctorInfo = getDoctorInfoWithFallback(appointment.getDoctorId());

        AppointmentDetailDTO detailDTO = new AppointmentDetailDTO();
        detailDTO.setAppointmentId(appointment.getId());
        detailDTO.setPatient(patientInfo);
        detailDTO.setDoctor(doctorInfo);
        detailDTO.setAppointmentDate(appointment.getAppointmentDate());
        detailDTO.setStatus(appointment.getStatus());

        return detailDTO;
    }

    @CircuitBreaker(name = "patient-service", fallbackMethod = "getPatientInfoFallback")
    public PatientInfoDTO getPatientInfoWithFallback(Long patientId) {
        return patientServiceClient.getPatientById(patientId);
    }

    @CircuitBreaker(name = "doctor-service", fallbackMethod = "getDoctorInfoFallback")
    public DoctorInfoDTO getDoctorInfoWithFallback(Long doctorId) {
        return doctorServiceClient.getDoctorById(doctorId);
    }

    public PatientInfoDTO getPatientInfoFallback(Long patientId, Exception ex) {
        PatientInfoDTO fallback = new PatientInfoDTO();
        fallback.setId(patientId);
        fallback.setName("Service Patient indisponible");
        fallback.setEmail("unavailable@medical.com");
        fallback.setAge(0);
        return fallback;
    }

    public DoctorInfoDTO getDoctorInfoFallback(Long doctorId, Exception ex) {
        DoctorInfoDTO fallback = new DoctorInfoDTO();
        fallback.setId(doctorId);
        fallback.setName("Service Docteur indisponible");
        fallback.setSpeciality("Non disponible");
        fallback.setEmail("unavailable@medical.com");
        return fallback;
    }

    public AppointmentDTO updateAppointment(Long id, AppointmentDTO appointmentDTO) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Rendez-vous non trouvé avec l'ID: " + id));

        appointment.setPatientId(appointmentDTO.getPatientId());
        appointment.setDoctorId(appointmentDTO.getDoctorId());
        appointment.setAppointmentDate(appointmentDTO.getAppointmentDate());
        appointment.setStatus(appointmentDTO.getStatus());

        Appointment updatedAppointment = appointmentRepository.save(appointment);
        return convertToDTO(updatedAppointment);
    }

    public void deleteAppointment(Long id) {
        if (!appointmentRepository.existsById(id)) {
            throw new RuntimeException("Rendez-vous non trouvé avec l'ID: " + id);
        }
        appointmentRepository.deleteById(id);
    }

    public AppointmentDTO getAppointmentById(Long id) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Rendez-vous non trouvé avec l'ID: " + id));
        return convertToDTO(appointment);
    }

    public List<AppointmentDTO> getAllAppointments() {
        return appointmentRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<AppointmentDTO> getAppointmentsByPatientId(Long patientId) {
        return appointmentRepository.findByPatientId(patientId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<AppointmentDTO> getAppointmentsByDoctorId(Long doctorId) {
        return appointmentRepository.findByDoctorId(doctorId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private AppointmentDTO convertToDTO(Appointment appointment) {
        AppointmentDTO dto = new AppointmentDTO();
        dto.setId(appointment.getId());
        dto.setPatientId(appointment.getPatientId());
        dto.setDoctorId(appointment.getDoctorId());
        dto.setAppointmentDate(appointment.getAppointmentDate());
        dto.setStatus(appointment.getStatus());
        return dto;
    }

}
