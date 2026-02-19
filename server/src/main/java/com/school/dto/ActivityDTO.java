package com.school.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDate;

@Data
@AllArgsConstructor
public class ActivityDTO {
    private String activityType;
    private LocalDate activityDate;
}
