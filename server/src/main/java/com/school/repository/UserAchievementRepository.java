package com.school.repository;

import com.school.entity.UserAchievement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface UserAchievementRepository
        extends JpaRepository<UserAchievement, Long> {
    List<UserAchievement> findByUserId(Long userId);
    @Query("""
        SELECT a.icon, a.name
        FROM UserAchievement ua
        JOIN Achievement a ON ua.achievementId = a.id
        WHERE ua.userId = :userId
    """)
    List<Object[]> findAchievements(@Param("userId") Long userId);
}
