package com.surya.quiz.app.dto;

import lombok.Data;

@Data
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private String role; // STUDENT or ADMIN (optional) - default STUDENT
}
