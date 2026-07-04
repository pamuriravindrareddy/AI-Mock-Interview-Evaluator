package com.prabh.mockinterview.resume;

import com.prabh.mockinterview.entity.InterviewQuestion;
import com.prabh.mockinterview.entity.Resume;
import com.prabh.mockinterview.repository.InterviewQuestionRepository;
import com.prabh.mockinterview.repository.ResumeRepository;
import com.prabh.mockinterview.service.QuestionGeneratorService;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/resume")
public class ResumeController {

    @Autowired
    private ResumeRepository resumeRepository;

    @Autowired
    private QuestionGeneratorService questionGeneratorService;

    @Autowired
    private InterviewQuestionRepository interviewQuestionRepository;

    @PostMapping("/upload")
    public List<String> uploadResume(
            @RequestParam("file") MultipartFile file) throws IOException {

        PDDocument document = Loader.loadPDF(file.getBytes());

        PDFTextStripper stripper = new PDFTextStripper();

        String text = stripper.getText(document);

        document.close();

        // Save resume text
        Resume resume = new Resume(text);
        resumeRepository.save(resume);

        // Generate questions
        List<String> generatedQuestions =
                questionGeneratorService.generateQuestions(text);

        // Save generated questions
        for (String q : generatedQuestions) {

            InterviewQuestion question =
                    new InterviewQuestion(q, "Generated");

            interviewQuestionRepository.save(question);
        }

        return generatedQuestions;
    }
}