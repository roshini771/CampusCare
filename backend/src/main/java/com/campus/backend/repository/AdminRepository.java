
package com.campus.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.campus.backend.model.admin;

import java.util.Optional;

@Repository
public interface AdminRepository extends JpaRepository<admin, Long> {

    Optional<admin> findByUsername(String username);

    boolean existsByUsername(String username);
}
