package com.school.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class DashboardResponse {

    // Top Cards
    private int overallScore;          // 0–100
    private int modulesDone;            // 0/9
    private int learningStreak;         // days
    private int classRank;              // #5
    private int totalStudents;          // 1247

    // Activity
    private List<ActivityDTO> recentActivity;
    private WeeklyProgressDTO weeklyProgress;

    // Achievements
    private List<AchievementDTO> achievements;

    // Leaderboard
    private List<LeaderboardDTO> leaderboard;
}
