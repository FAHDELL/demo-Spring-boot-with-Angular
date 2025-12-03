package net.fahd.backend_students_app;

import net.fahd.backend_students_app.entities.Payment;
import net.fahd.backend_students_app.entities.PaymentStatus;
import net.fahd.backend_students_app.entities.PaymentType;
import net.fahd.backend_students_app.entities.Student;
import net.fahd.backend_students_app.repository.PaymentRepository;
import net.fahd.backend_students_app.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.time.LocalDate;
import java.util.Random;
import java.util.UUID;

@SpringBootApplication
public class BackendStudentsAppApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendStudentsAppApplication.class, args);
	}

	@Bean
	public CommandLineRunner commandLineRunner(StudentRepository studentRepository, PaymentRepository paymentRepository){
		return args -> {
			studentRepository.save(Student.builder()
							.id(UUID.randomUUID().toString())
							.code("112233")
							.firstName("Mohammed")
							.lastName("zakori")
					.build());
			studentRepository.save(Student.builder()
					.id(UUID.randomUUID().toString())
					.code("112244")
					.firstName("Imane")
					.lastName("talib")
					.build());
			studentRepository.save(Student.builder()
					.id(UUID.randomUUID().toString())
					.code("112255")
					.firstName("Ahmed")
					.lastName("ibrahimi")
					.build());

			PaymentType [] paymentTypes = PaymentType.values();
			Random random = new Random();
			studentRepository.findAll().forEach(student -> {

				for (int i=0 ; i<10; i++){
					int index = random.nextInt(paymentTypes.length);
					Payment payment = Payment.builder()
							.amount(1000+(int)(Math.random()*10000))
							.date(LocalDate.now())
							.type(paymentTypes[index])
							.status(PaymentStatus.CREATED)
							.file(UUID.randomUUID().toString())
							.student(student)
							.build();
					paymentRepository.save(payment);
				}
			});
		};
	}
}
