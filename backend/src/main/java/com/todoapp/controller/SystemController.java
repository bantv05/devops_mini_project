package com.todoapp.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
public class SystemController {

    @Value("${spring.application.name:TodoApp}")
    private String appName;

    // Health check endpoint
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        return ResponseEntity.ok(Map.of("status", "ok"));
    }

    // About endpoint
    @GetMapping("/about")
    public ResponseEntity<Map<String, String>> about() {
        return ResponseEntity.ok(Map.of(
                "student_name", "Trịnh Văn Ban",
                "student_id", "2251220134",
                "class", "22CT3",
                "app_name", appName,
                "description", "Ứng dụng quản lý công việc (Todo App)"
        ));
    }
}
