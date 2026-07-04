package com.prabh.mockinterview.repository;

import com.prabh.mockinterview.entity.Resume;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ResumeRepository extends JpaRepository<Resume, Long> {
}