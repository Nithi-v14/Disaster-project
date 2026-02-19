package com.school.repository;

import com.school.entity.UserActivity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface UserActivityRepository extends JpaRepository<UserActivity, Long> {

    @Query("""
        SELECT ua
        FROM UserActivity ua
        WHERE ua.userId = :userId
        ORDER BY ua.activityDate DESC
    """)
    List<UserActivity> findRecentActivity(@Param("userId") Long userId);

    @Query("""
        SELECT ua
        FROM UserActivity ua
        WHERE ua.userId = :userId
          AND ua.activityDate BETWEEN :start AND :end
    """)
    List<UserActivity> weeklyActivity(
            @Param("userId") Long userId,
            @Param("start") LocalDate start,
            @Param("end") LocalDate end
    );
    List<UserActivity> findTop5ByUserIdOrderByActivityDateDesc(Long userId);

}
