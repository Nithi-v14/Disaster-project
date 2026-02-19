package com.school.repository;
import com.school.entity.QuizAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Long> {
    List<QuizAttempt> findByUserId(Long userId);
    // Overall Score (average)
    @Query("""
        SELECT COALESCE(AVG(q.score), 0)
        FROM QuizAttempt q
        WHERE q.userId = :userId
    """)
    Optional<Integer> getAverageScore(@Param("userId") Long userId);

    @Query("""
        SELECT COUNT(q)
        FROM QuizAttempt q
        WHERE q.userId = :userId
    """)
    int countAttempts(@Param("userId") Long userId);

    @Query("""
SELECT COUNT(DISTINCT q2.userId) + 1
FROM QuizAttempt q2
WHERE (
    SELECT AVG(q1.score)
    FROM QuizAttempt q1
    WHERE q1.userId = :userId
) < (
    SELECT AVG(q3.score)
    FROM QuizAttempt q3
    WHERE q3.userId = q2.userId
)
""")
    Integer getUserRank(@Param("userId") Long userId);

    @Query("""
        SELECT u.email, AVG(q.score)
        FROM QuizAttempt q
        JOIN User u ON u.id = q.userId
        GROUP BY u.email
        ORDER BY AVG(q.score) DESC
    """)
    List<Object[]> getLeaderboard();
}
