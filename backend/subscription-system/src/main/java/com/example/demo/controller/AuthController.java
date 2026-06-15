package com.example.demo.controller;

import com.example.demo.dtocom.LoginRequest;
import com.example.demo.dtocom.RegisterRequest;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.security.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    @GetMapping("/test")
    public String test() {
        return "API is working!";
    }

    @PostMapping("/register")
    public Object register(@RequestBody RegisterRequest request) {

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return Map.of("message", "Email already registered");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setPassword(encoder.encode(request.getPassword()));
        user.setRole(
                (request.getRole() == null || request.getRole().isBlank())
                        ? "USER"
                        : request.getRole().toUpperCase()
        );

        userRepository.save(user);

        return Map.of("message", "Registration Successful");
    }

    @PostMapping("/login")
    public Object login(@RequestBody LoginRequest request) {

        Optional<User> userOpt =
                userRepository.findByEmail(request.getEmail());

        if (userOpt.isPresent()
                && encoder.matches(request.getPassword(), userOpt.get().getPassword())) {

            User user = userOpt.get();

            Map<String, Object> response = new HashMap<>();

            response.put("message", "Login Successful");
            response.put("token", jwtUtil.generateToken(user.getEmail(), user.getRole()));
            response.put("role", user.getRole());
            response.put("userId", user.getUserId());
            response.put("name", user.getName());

            return response;
        }

        return Map.of("message", "Invalid Email or Password");
    }
}