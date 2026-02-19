package com.school.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.Map;

@Data
@AllArgsConstructor
public class WeeklyProgressDTO {
    private Map<String, DayProgressDTO> progress;
}
