package net.fahd.backend_students_app.repository;

import net.fahd.backend_students_app.entities.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student,String> {
    Student findByCode(String code);
}
