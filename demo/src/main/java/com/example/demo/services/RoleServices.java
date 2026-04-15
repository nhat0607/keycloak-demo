package com.example.demo.services;

import com.example.demo.dto.PageResponse;
import org.keycloak.admin.client.Keycloak;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class RoleServices {

    private final Keycloak keycloak;

    @Value("${spring.keycloak.realm}")
    private String keycloakRealm;

    public RoleServices(Keycloak keycloak) {
        this.keycloak = keycloak;
    }

}
