package com.school.repository;

import com.school.entity.UserModule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;

public interface UserModuleRepository extends JpaRepository<UserModule, Long> {

    @Query("""
        SELECT COUNT(m)
        FROM UserModule m
        WHERE m.userId = :userId
          AND m.completed = true
    """)
    int countCompletedModules(@Param("userId") Long userId);

    @Query("""
        SELECT COUNT(m)
        FROM UserModule m
        WHERE m.userId = :userId
          AND m.completedAt >= :startDate
    """)
    int countModulesFrom(
            @Param("userId") Long userId,
            @Param("startDate") LocalDateTime startDate
    );
}
