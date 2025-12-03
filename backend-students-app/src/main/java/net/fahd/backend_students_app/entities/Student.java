package net.fahd.backend_students_app.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class Student {
    @Id
    private String id;
    @Column(unique = true)
    private  String code;
    private String firstName;
    private String lastName;
    private String email;
    private  String photo;
}
