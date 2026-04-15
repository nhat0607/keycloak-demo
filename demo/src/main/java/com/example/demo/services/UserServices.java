package com.example.demo.services;

import com.example.demo.dto.PageResponse;
import com.example.demo.dto.UserRequest;
import com.example.demo.dto.UserResponse;
import com.example.demo.repository.GroupClient;
import com.example.demo.repository.UserClient;
import org.keycloak.representations.idm.CredentialRepresentation;
import org.keycloak.representations.idm.GroupRepresentation;
import org.keycloak.representations.idm.UserRepresentation;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserServices {

    private final UserClient userClient;
    private final GroupClient groupClient;

    public UserServices(UserClient userClient, GroupClient groupClient) {
        this.userClient = userClient;
        this.groupClient = groupClient;
    }

    public PageResponse<UserResponse> getUsers(int page, int size) {
        int firstResult = page * size;
        List<UserRepresentation> kcUsers = userClient.findUsers(firstResult, size);

        List<UserResponse> userList = kcUsers.stream().map(kcUser -> {
            // Lấy danh sách groups của user này
            List<GroupRepresentation> userGroups = userClient.getUserGroups(kcUser.getId());

            // Xử lý lấy tên group (Vì business logic quy định 1 user chỉ có 1 group)
            String groupName = null;
            if (userGroups != null && !userGroups.isEmpty()) {
                groupName = userGroups.get(0).getName();
            }

            return new UserResponse(
                    kcUser.getId(),
                    kcUser.getUsername(),
                    kcUser.getEmail(),
                    kcUser.getFirstName(),
                    kcUser.getLastName(),
                    groupName // Truyền thêm groupName vào Response
            );
        }).collect(Collectors.toList());

        long totalElements = userClient.countUsers();
        return new PageResponse<>(userList, totalElements);
    }

    public void createUser(UserRequest userRequest) {
        UserRepresentation user = new UserRepresentation();
        user.setUsername(userRequest.getUsername());
        user.setEmail(userRequest.getEmail());
        user.setEnabled(true);
        user.setFirstName(userRequest.getFirstName());
        user.setLastName(userRequest.getLastName());

        CredentialRepresentation credential = new CredentialRepresentation();
        credential.setType(CredentialRepresentation.PASSWORD);
        credential.setValue(userRequest.getPassword());
        credential.setTemporary(true);

        user.setCredentials(Collections.singletonList(credential));

        // The repository handles the Keycloak HTTP Response and Exception throwing
        String newUserId = userClient.saveAndReturnId(user);

        String requestedGroupName = userRequest.getGroup();
        if (requestedGroupName != null && !requestedGroupName.trim().isEmpty()) {
            String groupId = groupClient.getGroupIdByName(requestedGroupName);
            userClient.joinGroup(newUserId, groupId);
        }
    }

    public void updateUser(String id, UserRequest userRequest) {
        // Cập nhật thông tin cơ bản
        UserRepresentation user = userClient.findById(id);
        user.setFirstName(userRequest.getFirstName());
        user.setLastName(userRequest.getLastName());
        user.setEmail(userRequest.getEmail());
        userClient.update(id, user);

        // Cập nhật Group (Đảm bảo chỉ có 1 group)
        String requestedGroupName = userRequest.getGroup();

        if (requestedGroupName != null && !requestedGroupName.trim().isEmpty()) {
            String newGroupId = groupClient.getGroupIdByName(requestedGroupName);

            // Lấy danh sách các group hiện tại của User trong Keycloak
            List<GroupRepresentation> currentGroups = userClient.getUserGroups(id);

            boolean isAlreadyInTargetGroup = false;

            // Xóa user khỏi tất cả các group CŨ không khớp với group MỚI
            for (GroupRepresentation currentGroup : currentGroups) {
                if (currentGroup.getId().equals(newGroupId)) {
                    isAlreadyInTargetGroup = true; // User đã ở sẵn trong group này rồi
                } else {
                    userClient.leaveGroup(id, currentGroup.getId()); // Gỡ khỏi group cũ
                }
            }

            // Nếu user chưa nằm trong group mới thì tiến hành Join
            if (!isAlreadyInTargetGroup) {
                userClient.joinGroup(id, newGroupId);
            }
        }
    }

    public void deleteUser(String id) {
        userClient.delete(id);
    }
}