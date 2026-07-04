package com.prabh.mockinterview.service;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class SkillExtractorService {

    public List<String> extractSkills(String resumeText) {

        List<String> skills = new ArrayList<>();

        String text = resumeText.toLowerCase();

        if(text.contains("java")) skills.add("Java");
        if(text.contains("spring")) skills.add("Spring Boot");
        if(text.contains("mysql")) skills.add("MySQL");
        if(text.contains("hibernate")) skills.add("Hibernate");
        if(text.contains("react")) skills.add("React");
        if(text.contains("javascript")) skills.add("JavaScript");
        if(text.contains("python")) skills.add("Python");

        return skills;
    }
}