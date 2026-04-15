package com.example.demo.dto;

import lombok.Data;

@Data
public class UserRequest {
    private String username;
    private String email;
    private String password;

    private String firstName;
    private String lastName;

    private String group;
}
