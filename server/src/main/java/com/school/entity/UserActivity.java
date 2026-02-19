package com.school.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "user_activity")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserActivity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;
    @Column(nullable = false)
    private String activityType; // QUIZ, MODULE, LOGIN

    @Column(name = "activity_date", nullable = false)
    private LocalDate activityDate;

    @Column(name = "modules_completed", nullable = false)
    private Integer modulesCompleted = 0;

    @Column(name = "quizzes_taken", nullable = false)
    private Integer quizzesTaken = 0;
}
