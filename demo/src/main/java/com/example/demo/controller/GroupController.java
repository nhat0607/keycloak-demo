package com.example.demo.controller;

import com.example.demo.repository.GroupClient;
import org.keycloak.representations.idm.GroupRepresentation;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/groups")
@CrossOrigin(origins = "http://localhost:5173")
public class GroupController {

    private final GroupClient groupClient;

    public GroupController(GroupClient groupClient) {
        this.groupClient = groupClient;
    }

    @GetMapping
    public ResponseEntity<List<String>> getAllGroups() {
        List<String> groupNames = groupClient.findAllGroups().stream()
                .map(GroupRepresentation::getName)
                .collect(Collectors.toList());

        return ResponseEntity.ok(groupNames);
    }
}