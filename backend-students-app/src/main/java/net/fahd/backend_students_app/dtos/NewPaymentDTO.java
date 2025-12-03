package net.fahd.backend_students_app.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import net.fahd.backend_students_app.entities.PaymentType;

import java.time.LocalDate;

@Data @AllArgsConstructor @NoArgsConstructor
public class NewPaymentDTO {

    private LocalDate date;
    private double amount;
    private PaymentType type;
    private String studentcode;
}
