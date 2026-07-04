package com.prabh.mockinterview.entity;

import jakarta.persistence.*;

@Entity
public class InterviewQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String question;

    private String category;

    public InterviewQuestion() {
    }

    public InterviewQuestion(String question, String category) {
        this.question = question;
        this.category = category;
    }

    public Long getId() {
        return id;
    }

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }
}