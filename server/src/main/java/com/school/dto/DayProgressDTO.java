package com.school.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class DayProgressDTO {
    private int modules;
    private int quizzes;
}

