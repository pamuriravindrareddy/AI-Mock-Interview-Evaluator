package com.prabh.mockinterview.service;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class QuestionGeneratorService {

    public List<String> generateQuestions(String resumeText) {

        List<String> questions = new ArrayList<>();

        String text = resumeText.toLowerCase();

        if(text.contains("nxt watch")) {
            questions.add("Why did you choose JWT authentication in Nxt Watch?");
            questions.add("How does protected routing work?");
        }

        if(text.contains("jobby")) {
            questions.add("Explain the architecture of Jobby App.");
            questions.add("How did you manage user sessions?");
        }

        if(text.contains("react")) {
            questions.add("What is Virtual DOM?");
            questions.add("Explain React component lifecycle.");
        }

        if(text.contains("java")) {
            questions.add("Explain OOP principles.");
            questions.add("Difference between HashMap and ConcurrentHashMap?");
        }

        return questions;
    }
}