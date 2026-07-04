package com.prabh.mockinterview.controller;

import com.prabh.mockinterview.model.Question;
import com.prabh.mockinterview.repository.QuestionRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class InterviewController {

    private final QuestionRepository questionRepository;

    public InterviewController(QuestionRepository questionRepository) {
        this.questionRepository = questionRepository;
    }

    @GetMapping("/questions")
    public List<Question> getQuestions() {
        return questionRepository.findAll();
    }
}