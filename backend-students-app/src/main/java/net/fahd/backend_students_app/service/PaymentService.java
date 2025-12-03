package net.fahd.backend_students_app.service;

import net.fahd.backend_students_app.dtos.NewPaymentDTO;
import net.fahd.backend_students_app.entities.Payment;
import net.fahd.backend_students_app.entities.PaymentStatus;
import net.fahd.backend_students_app.entities.PaymentType;
import net.fahd.backend_students_app.entities.Student;
import net.fahd.backend_students_app.repository.PaymentRepository;
import net.fahd.backend_students_app.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.URI;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.UUID;

@Service
@Transactional
public class PaymentService {

    private StudentRepository studentRepository;
    private PaymentRepository paymentRepository;

    public PaymentService(StudentRepository studentRepository, PaymentRepository paymentRepository) {
        this.studentRepository = studentRepository;
        this.paymentRepository = paymentRepository;
    }

    public Payment savePayment(MultipartFile file,
                               NewPaymentDTO newPaymentDTO) throws IOException {

        Path path = Paths.get(System.getProperty("user.home"),"students-app-files","payments");
        if(!Files.exists(path)){
            Files.createDirectories(path);
        }

        String fileId = UUID.randomUUID().toString();
        Path filepath = Paths.get(System.getProperty("user.home"),"students-app-files","payments",fileId+".pdf");
        Files.copy(file.getInputStream(),filepath);

        Student student = studentRepository.findByCode(newPaymentDTO.getStudentcode());
        Payment payment = Payment.builder()
                .type(newPaymentDTO.getType())
                .date(newPaymentDTO.getDate())
                .amount(newPaymentDTO.getAmount())
                .student(student)
                .status(PaymentStatus.CREATED)
                .file(filepath.toUri().toString())
                .build();
        Payment savePayment = paymentRepository.save(payment);
        return savePayment;
    }

    public Payment updatePayment(Long id, PaymentStatus paymentStatus) {

        Payment payment = paymentRepository.findById(id).get();
        payment.setStatus(paymentStatus);

        return paymentRepository.save(payment);
    }

    public byte[] getPaymentFile(Long paymentId) throws IOException {
        Payment payment = paymentRepository.findById(paymentId).get();
        String filePath = payment.getFile();
        return Files.readAllBytes(Path.of(URI.create(filePath)));
    }

}
