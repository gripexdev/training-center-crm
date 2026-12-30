package com.trainingcenter.controller;

import com.trainingcenter.entity.User;
import com.trainingcenter.exception.JwtAuthenticationEntryPoint;
import com.trainingcenter.repository.UserRepository;
import com.trainingcenter.service.CustomUserDetailsService;
import com.trainingcenter.util.JwtTokenProvider;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.authority.AuthorityUtils;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private CustomUserDetailsService customUserDetailsService;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @Autowired
    private JwtAuthenticationEntryPoint jwtAuthenticationEntryPoint;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest, HttpServletResponse response) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginRequest.getUsername(),
                            loginRequest.getPassword()
                    )
            );

            UserDetails userDetails = customUserDetailsService.loadUserByUsername(loginRequest.getUsername());
            String token = jwtTokenProvider.generateToken(userDetails);

            // Extract role from authorities (remove ROLE_ prefix)
            String role = userDetails.getAuthorities().stream()
                .findFirst()
                .map(a -> a.getAuthority().replace("ROLE_", ""))
                .orElse("USER");

            // Get the email and display name from the User entity - try by username first, then by email
            User user = userRepository.findByUsername(loginRequest.getUsername()).orElseGet(() ->
                userRepository.findByEmail(loginRequest.getUsername()).orElse(null));
            String email = user != null ? user.getEmail() : userDetails.getUsername();
            String displayName = user != null ? buildDisplayName(user) : email;
            return ResponseEntity.ok(new AuthResponse(token, role, email, displayName));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new AuthResponse(null, null, null, "Invalid credentials"));
        }
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(HttpServletRequest request) {
        String token = request.getHeader("Authorization");
        if (token != null && token.startsWith("Bearer ")) {
            String jwt = token.substring(7);
            String username = jwtTokenProvider.getUsernameFromToken(jwt);
            UserDetails userDetails = customUserDetailsService.loadUserByUsername(username);
            String role = userDetails.getAuthorities().stream()
                .findFirst()
                .map(a -> a.getAuthority().replace("ROLE_", ""))
                .orElse("USER");
            // Get the email and display name from the User entity - try by username first, then by email
            User user = userRepository.findByUsername(username).orElseGet(() ->
                userRepository.findByEmail(username).orElse(null));
            String email = user != null ? user.getEmail() : null;
            String displayName = user != null ? buildDisplayName(user) : email;
            return ResponseEntity.ok(new UserInfoWithEmail(
                    userDetails.getUsername(),
                    email,
                    role,
                    displayName,
                    userDetails.getAuthorities().stream()
                            .map(a -> a.getAuthority())
                            .collect(Collectors.toList()),
                    userDetails.isEnabled()
            ));
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("No token provided");
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletRequest request, HttpServletResponse response) {
        // In a stateless JWT app, logout is handled client-side by removing the token
        return ResponseEntity.ok("Logged out successfully");
    }

    // DTOs
    public static class LoginRequest {
        private String username;
        private String password;

        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class AuthResponse {
        private String token;
        private String role;
        private String email;
        private String displayName;
        private String error;

        public AuthResponse(String token, String role, String email) {
            this.token = token;
            this.role = role;
            this.email = email;
            this.displayName = email;
            this.error = null;
        }

        public AuthResponse(String token, String role, String email, String displayName) {
            this.token = token;
            this.role = role;
            this.email = email;
            this.displayName = displayName;
            this.error = null;
        }

        public AuthResponse(String token, String role, String email, String error) {
            this.token = token;
            this.role = role;
            this.email = email;
            this.displayName = email;
            this.error = error;
        }

        public String getToken() { return token; }
        public void setToken(String token) { this.token = token; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getDisplayName() { return displayName != null ? displayName : email; }
        public void setDisplayName(String displayName) { this.displayName = displayName; }
        public String getError() { return error; }
        public void setError(String error) { this.error = error; }
    }

    private String buildDisplayName(User user) {
        StringBuilder sb = new StringBuilder();
        if (user.getFirstName() != null && !user.getFirstName().isBlank()) {
            sb.append(user.getFirstName());
        }
        if (user.getLastName() != null && !user.getLastName().isBlank()) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(user.getLastName());
        }
        return sb.length() > 0 ? sb.toString() : user.getEmail();
    }

    public static class UserInfo {
        private String username;
        private String role;
        private List<String> roles;
        private boolean enabled;

        public UserInfo(String username, String role, List<String> roles, boolean enabled) {
            this.username = username;
            this.role = role;
            this.roles = roles;
            this.enabled = enabled;
        }

        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
        public List<String> getRoles() { return roles; }
        public void setRoles(List<String> roles) { this.roles = roles; }
        public boolean isEnabled() { return enabled; }
        public void setEnabled(boolean enabled) { this.enabled = enabled; }
    }

    public static class UserInfoWithEmail {
        private String username;
        private String email;
        private String displayName;
        private String role;
        private List<String> roles;
        private boolean enabled;

        public UserInfoWithEmail(String username, String email, String role, String displayName, List<String> roles, boolean enabled) {
            this.username = username;
            this.email = email;
            this.role = role;
            this.displayName = displayName;
            this.roles = roles;
            this.enabled = enabled;
        }

        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getDisplayName() { return displayName != null ? displayName : email; }
        public void setDisplayName(String displayName) { this.displayName = displayName; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
        public List<String> getRoles() { return roles; }
        public void setRoles(List<String> roles) { this.roles = roles; }
        public boolean isEnabled() { return enabled; }
        public void setEnabled(boolean enabled) { this.enabled = enabled; }
    }
}