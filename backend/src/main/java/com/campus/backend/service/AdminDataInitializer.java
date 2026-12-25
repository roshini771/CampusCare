
package com.campus.backend.service;

import com.campus.backend.model.admin;
import com.campus.backend.repository.AdminRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminDataInitializer {

    @Bean
    public CommandLineRunner createAdmin(
            AdminRepository adminRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            if (!adminRepository.existsByUsername("admin")) {

                admin admin = new admin();

                admin.setUsername("admin");

                admin.setPassword(
                    passwordEncoder.encode("admin123")
                );

                adminRepository.save(admin);

                System.out.println("Admin account created successfully!");
            }
        };
    }
}
