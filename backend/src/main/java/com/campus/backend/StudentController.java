
package com.campus.backend;

import com.campus.backend.model.Student;
import com.campus.backend.repository.StudentRepository;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/students")

// Allow frontend to connect with backend
@CrossOrigin(origins = {
    "http://127.0.0.1:5500",
    "http://localhost:5500"
})

public class StudentController {

    private final StudentRepository studentRepository;

    // Constructor Injection
    public StudentController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // GET API - View all students
    @GetMapping
    public List<Student> getStudents() {

        return studentRepository.findAll();
    }

    // POST API - Add a new student
    @PostMapping
    public Student addStudent(@RequestBody Student student) {

        return studentRepository.save(student);
    }

    // PUT API - Update an existing student
    @PutMapping("/{rollNumber}")
    public ResponseEntity<Student> updateStudent(
            @PathVariable int rollNumber,
            @RequestBody Student updatedStudent) {

        return studentRepository.findById(rollNumber)
                .map(student -> {

                    student.setName(updatedStudent.getName());
                    student.setEmail(updatedStudent.getEmail());
                    student.setPhone(updatedStudent.getPhone());
                    student.setDepartment(updatedStudent.getDepartment());
                    student.setYear(updatedStudent.getYear());
                    student.setMarks(updatedStudent.getMarks());

                    Student savedStudent =
                            studentRepository.save(student);

                    return ResponseEntity.ok(savedStudent);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE API - Delete a student
    @DeleteMapping("/{rollNumber}")
    public ResponseEntity<String> deleteStudent(
            @PathVariable int rollNumber) {

        if (!studentRepository.existsById(rollNumber)) {

            return ResponseEntity.notFound().build();
        }

        studentRepository.deleteById(rollNumber);

        return ResponseEntity.ok(
                "Student deleted successfully"
        );
    }
}
