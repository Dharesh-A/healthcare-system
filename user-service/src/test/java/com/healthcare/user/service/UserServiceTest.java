package com.healthcare.user.service;

import com.healthcare.user.entity.User;
import com.healthcare.user.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UserService userService;

    @Test
    void testFindById_Success() {
        // Given
        Long userId = 1L;
        User user = new User();
        user.setId(userId);
        user.setName("Test User");
        
        when(userRepository.findById(userId)).thenReturn(Optional.of(user));

        // When
        User result = userService.findById(userId);

        // Then
        assertNotNull(result);
        assertEquals(userId, result.getId());
        assertEquals("Test User", result.getName());
        verify(userRepository).findById(userId);
    }

    @Test
    void testFindById_NotFound() {
        // Given
        Long userId = 1L;
        when(userRepository.findById(userId)).thenReturn(Optional.empty());

        // When & Then
        RuntimeException exception = assertThrows(RuntimeException.class, 
            () -> userService.findById(userId));
        assertEquals("User not found", exception.getMessage());
    }

    @Test
    void testLogin_Success() {
        // Given
        String email = "test@example.com";
        String password = "password123";
        String hashedPassword = "hashedPassword";
        
        User user = new User();
        user.setId(1L);
        user.setEmail(email);
        user.setPassword(hashedPassword);
        user.setName("Test User");
        user.setRole(User.Role.PATIENT);
        
        when(userRepository.findByEmail(email)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches(password, hashedPassword)).thenReturn(true);

        // When
        var result = userService.login(email, password);

        // Then
        assertNotNull(result);
        assertEquals(1L, result.get("id"));
        assertEquals("Test User", result.get("name"));
        assertEquals("PATIENT", result.get("role"));
        assertTrue(result.get("token").toString().startsWith("Bearer jwt-token-"));
    }
}