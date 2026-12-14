package com.example.demo;

import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface StudentRepository extends MongoRepository<Student, String> {

    List<Student> findByNameContainingIgnoreCase(String name);

    List<Student> findByDepartmentContainingIgnoreCase(String department);

    List<Student> findByNameContainingIgnoreCaseOrDepartmentContainingIgnoreCase(
            String name, String department);
}