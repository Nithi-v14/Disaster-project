package com.school.service;

import com.school.dto.*;
import com.school.entity.UserActivity;
import com.school.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final QuizAttemptRepository quizRepo;
    private final UserModuleRepository moduleRepo;
    private final UserActivityRepository activityRepo;
    private final UserAchievementRepository achievementRepo;
    private final UserRepository userRepo;

    public DashboardResponse getDashboard(Long userId) {

        int overallScore = quizRepo.getAverageScore(userId).orElse(0);
        int modulesDone = moduleRepo.countCompletedModules(userId);
        int streak = calculateStreak(userId);
        Integer rankValue = quizRepo.getUserRank(userId);
        int rank = rankValue != null ? rankValue : 0;
        int totalStudents = userRepo.countStudents();

        return DashboardResponse.builder()
                .overallScore(overallScore)
                .modulesDone(modulesDone)
                .learningStreak(streak)
                .classRank(rank)
                .totalStudents(totalStudents)
                .recentActivity(getRecentActivity(userId))
                .weeklyProgress(getWeeklyProgress(userId))
                .achievements(getAchievements(userId))
                .leaderboard(getLeaderboard())
                .build();
    }
    public List<LeaderboardDTO> getLeaderboard() {
        List<Object[]> rows =
                quizRepo.getLeaderboard().stream().limit(10).toList();

        List<LeaderboardDTO> result = new ArrayList<>();
        int rank = 1;

        for (Object[] row : rows) {
            result.add(new LeaderboardDTO(
                    rank++,
                    (String) row[0],
                    ((Double) row[1]).intValue()
            ));
        }
        return result;
    }

    public List<AchievementDTO> getAchievements(Long userId) {
        return achievementRepo.findByUserId(userId)
                .stream()
                .map(a -> new AchievementDTO(
                        a.getTitle()
                ))
                .toList();
    }

    public WeeklyProgressDTO getWeeklyProgress(Long userId) {

        LocalDate start = LocalDate.now().minusDays(6);
        LocalDate end = LocalDate.now();

        Map<String, DayProgressDTO> map = new HashMap<>();

        for (UserActivity ua : activityRepo.weeklyActivity(userId, start, end)) {

            String day = ua.getActivityDate()
                    .getDayOfWeek()
                    .name().substring(0,3);

            map.put(day,
                    new DayProgressDTO(
                            ua.getModulesCompleted(),
                            ua.getQuizzesTaken()
                    )
            );
        }

        return new WeeklyProgressDTO(map);
    }

    public List<ActivityDTO> getRecentActivity(Long userId) {

        return activityRepo.findRecentActivity(userId)
                .stream()
                .map(a -> new ActivityDTO(
                        a.getActivityType(),
                        a.getActivityDate()
                ))
                .toList();
    }
    public int calculateStreak(Long userId) {

        List<UserActivity> activities =
                activityRepo.findRecentActivity(userId);

        int streak = 0;
        LocalDate expected = LocalDate.now();

        for (UserActivity a : activities) {
            if (a.getActivityDate().equals(expected)) {
                streak++;
                expected = expected.minusDays(1);
            } else {
                break;
            }
        }
        return streak;
    }
}

