
package com.campus.backend.service;

import com.campus.backend.model.admin;
import com.campus.backend.repository.AdminRepository;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class AdminService implements UserDetailsService {

    private final AdminRepository adminRepository;

    public AdminService(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username)
            throws UsernameNotFoundException {

        admin adminDetails = adminRepository.findByUsername(username)
                .orElseThrow(() ->
                    new UsernameNotFoundException("Admin not found")
                );

        return User.withUsername(adminDetails.getUsername())
                .password(adminDetails.getPassword())
                .roles("ADMIN")
                .build();
    }
}
