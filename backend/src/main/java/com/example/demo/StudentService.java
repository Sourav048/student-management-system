package com.example.demo;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // GET all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // GET student by ID
    public Optional<Student> getStudentById(String id) {
        return studentRepository.findById(id);
    }

    // Search by name
    public List<Student> searchByName(String name) {
        return studentRepository.findByNameContainingIgnoreCase(name);
    }

    // Search by department
    public List<Student> searchByDepartment(String department) {
        return studentRepository.findByDepartmentContainingIgnoreCase(department);
    }

    // Search by name or department
    public List<Student> searchStudents(String keyword) {
        return studentRepository
                .findByNameContainingIgnoreCaseOrDepartmentContainingIgnoreCase(
                        keyword, keyword);
    }

    // POST new student
    public Student addStudent(Student student) {
        return studentRepository.save(student);
    }

    // PUT update student
    public Optional<Student> updateStudent(String id, Student updatedStudent) {
        return studentRepository.findById(id).map(student -> {
            student.setName(updatedStudent.getName());
            student.setEmail(updatedStudent.getEmail());
            student.setAge(updatedStudent.getAge());
            student.setDepartment(updatedStudent.getDepartment());
            student.setEnrollmentDate(updatedStudent.getEnrollmentDate());

            return studentRepository.save(student);
        });
    }

    // DELETE student
    public boolean deleteStudent(String id) {
        if (!studentRepository.existsById(id)) {
            return false;
        }

        studentRepository.deleteById(id);
        return true;
    }
}