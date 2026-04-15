package com.example.demo.repository;

import org.keycloak.admin.client.Keycloak;
import org.keycloak.representations.idm.GroupRepresentation;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GroupClient {

    private final Keycloak keycloak;

    @Value("${spring.keycloak.realm}")
    private String keycloakRealm;

    private GroupClient(Keycloak keycloak) {
        this.keycloak = keycloak;
    }

    public List<GroupRepresentation> findAllGroups() {
        return keycloak.realm(keycloakRealm).groups().groups();
    }

    public String getGroupIdByName(String groupName) {
        List<GroupRepresentation> groups = findAllGroups();
        return groups.stream()
                .filter(g -> g.getName().equals(groupName))
                .findFirst()
                .map(GroupRepresentation::getId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy Group: " + groupName));
    }


}
