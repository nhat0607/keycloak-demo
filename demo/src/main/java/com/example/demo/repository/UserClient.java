package com.example.demo.repository;

import jakarta.ws.rs.core.Response;
import org.keycloak.admin.client.Keycloak;
import org.keycloak.representations.idm.GroupRepresentation;
import org.keycloak.representations.idm.UserRepresentation;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserClient {

    private final Keycloak keycloak;

    @Value("${spring.keycloak.realm}")
    private String keycloakRealm;

    public UserClient(Keycloak keycloak) {
        this.keycloak = keycloak;
    }

    public List<UserRepresentation> findUsers(int firstResult, int maxResults) {
        return keycloak.realm(keycloakRealm)
                .users()
                .list(firstResult, maxResults);
    }

    public long countUsers() {
        return keycloak.realm(keycloakRealm)
                .users()
                .count();
    }

    public UserRepresentation findById(String id) {
        return keycloak.realm(keycloakRealm)
                .users()
                .get(id)
                .toRepresentation();
    }

//    public void save(UserRepresentation user) {
//        try (Response response = keycloak.realm(keycloakRealm).users().create(user)) {
//            if (response.getStatus() == 201) {
//                return;
//            } else if (response.getStatus() == 409) {
//                throw new IllegalStateException("Username hoặc Email đã tồn tại!");
//            } else {
//                String errorDetail = response.readEntity(String.class);
//                System.out.println("❌ KEYCLOAK BÁO LỖI: " + errorDetail);
//                throw new RuntimeException("Lỗi từ Keycloak. Mã lỗi: " + errorDetail);
//            }
//        }
//    }

    public String saveAndReturnId(UserRepresentation user) {
        try (Response response = keycloak.realm(keycloakRealm).users().create(user)) {
            if (response.getStatus() == 201) {
                // Trích xuất ID từ Header Location của JAX-RS
                String path = response.getLocation().getPath();
                return path.substring(path.lastIndexOf('/') + 1);
            } else if (response.getStatus() == 409) {
                throw new IllegalStateException("Username hoặc Email đã tồn tại!");
            } else {
                String errorDetail = response.readEntity(String.class);
                System.out.println("❌ KEYCLOAK BÁO LỖI: " + errorDetail);
                throw new RuntimeException("Lỗi từ Keycloak. Mã lỗi: " + errorDetail);
            }
        }
    }

    public void update(String id, UserRepresentation user) {
        keycloak.realm(keycloakRealm).users()
                .get(id)
                .update(user);
    }

    public void delete(String id) {
        try (Response response = keycloak.realm(keycloakRealm).users().delete(id)) {
            if (response.getStatus() == 204) {
                return;
            } else {
                String errorDetail = response.readEntity(String.class);
                throw new RuntimeException("Lỗi Keycloak: " + errorDetail);
            }
        }
    }

    public void joinGroup(String userId, String groupId) {
        keycloak.realm(keycloakRealm).users().get(userId).joinGroup(groupId);
    }

    // Gỡ 1 User khỏi 1 Group
    public void leaveGroup(String userId, String groupId) {
        keycloak.realm(keycloakRealm).users().get(userId).leaveGroup(groupId);
    }

    // Lấy danh sách các Group mà User này đang thuộc về
    public List<GroupRepresentation> getUserGroups(String userId) {
        return keycloak.realm(keycloakRealm).users().get(userId).groups();
    }
}
