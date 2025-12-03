package net.fahd.backend_students_app.web;

import net.fahd.backend_students_app.dtos.NewPaymentDTO;
import net.fahd.backend_students_app.entities.Payment;
import net.fahd.backend_students_app.entities.PaymentStatus;
import net.fahd.backend_students_app.entities.PaymentType;
import net.fahd.backend_students_app.entities.Student;
import net.fahd.backend_students_app.repository.PaymentRepository;
import net.fahd.backend_students_app.repository.StudentRepository;
import net.fahd.backend_students_app.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.awt.*;
import java.io.IOException;
import java.net.URI;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@CrossOrigin("*")
public class StudentRestController {
    private PaymentRepository paymentRepository;
    private StudentRepository studentRepository;
    @Autowired
    private PaymentService paymentService;

    public StudentRestController(PaymentRepository paymentRepository, StudentRepository studentRepository) {
        this.paymentRepository = paymentRepository;
        this.studentRepository = studentRepository;
    }

    @GetMapping("/payments")
    public List<Payment> allPayments(){
        return paymentRepository.findAll();
    }

    @GetMapping("/payments/{id}")
    public Payment findById(@PathVariable Long id){
        return paymentRepository.findById(id).get();
    }

    @GetMapping("/students")
    public  List<Student> allStudents(){
        return studentRepository.findAll();
    }

    @GetMapping("/students/{id}")
    public  Student findById(@PathVariable String id){
        return studentRepository.findById(id).get();
    }

    @GetMapping("/students/{code}/payments")
    public List<Payment> findByStudentCode(@PathVariable String code){
        return paymentRepository.findByStudentCode(code);
    }

    @PutMapping("/payments/{id}")
    public Payment updatePayment(@PathVariable Long id, @RequestParam PaymentStatus paymentStatus){

        return paymentService.updatePayment(id,paymentStatus);
    }

    @PostMapping (value = "/Payments", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Payment savePayment(@RequestParam("file") MultipartFile file,
                               NewPaymentDTO newPaymentDTO) throws IOException {

        return paymentService.savePayment(file,newPaymentDTO);
    }

    @GetMapping(value = "/paymentFile/{paymentId}",produces = MediaType.APPLICATION_PDF_VALUE)
    public byte[] getPaymentFile(@PathVariable Long paymentId) throws IOException {

        return  paymentService.getPaymentFile(paymentId);
    }
}
