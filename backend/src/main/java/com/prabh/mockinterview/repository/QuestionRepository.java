package com.prabh.mockinterview.repository;

import com.prabh.mockinterview.model.Question;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuestionRepository extends JpaRepository<Question, Long> {

}