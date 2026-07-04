package com.prabh.mockinterview.repository;

import com.prabh.mockinterview.entity.InterviewQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InterviewQuestionRepository
        extends JpaRepository<InterviewQuestion, Long> {
}