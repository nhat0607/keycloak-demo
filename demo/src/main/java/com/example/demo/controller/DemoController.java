package com.example.demo.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/demo")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DemoController {

    // Dùng @AuthenticationPrincipal Jwt jwt để bắt trực tiếp cái Token
    @GetMapping("/employee")
    @PreAuthorize("hasRole('employee')")
    public ResponseEntity<?> getEmployeeData(@AuthenticationPrincipal Jwt jwt) {

        // 1. Lấy từng trường cụ thể ra dùng
        String username = jwt.getClaimAsString("preferred_username");
        String email = jwt.getClaimAsString("email");
        String fullName = jwt.getClaimAsString("name");

        // 2. Hoặc lấy TOÀN BỘ dữ liệu có trong Token
        Map<String, Object> allClaims = jwt.getClaims();

        return ResponseEntity.ok(Map.of(
                "status", "Thành công 200",
                "message", "Chào " + fullName + " (" + username + "). Bạn đang truy cập bằng quyền Employee.",
                "email", email != null ? email : "Không có email",
                // Trả về toàn bộ payload của token để bạn dễ debug xem Keycloak gửi gì
                "full_token_data", allClaims
        ));
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('admin')")
    public ResponseEntity<?> getAdminData(@AuthenticationPrincipal Jwt jwt) {
        return ResponseEntity.ok(Map.of(
                "status", "Thành công 200",
                "message", "Chào " + jwt.getClaimAsString("preferred_username") + ", đây là khu vực dành riêng cho Admin.",
                "token_id", jwt.getId(),
                "expires_at", jwt.getExpiresAt() // Xem thời gian hết hạn token
        ));
    }
}