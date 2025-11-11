package com.surya.quiz.app.controller;

import com.surya.quiz.app.model.Question;
import com.surya.quiz.app.repositories.QuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/question")
public class QuestionController {
    @Autowired
    private QuestionRepository questionRepository;

    @PostMapping("/create")
    public ResponseEntity<Question> createQuestion(@RequestBody Question question) {
        Question saved = questionRepository.save(question);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Question>> getAllQuestions() {
        return ResponseEntity.ok(questionRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Question> getQuestionById(@PathVariable String id) {
        return questionRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<Question> updateQuestion(@PathVariable String id, @RequestBody Question qDetails) {
        return questionRepository.findById(id).map(q -> {
            q.setQuestionText(qDetails.getQuestionText());
            q.setOptions(qDetails.getOptions());
            q.setCorrectAnswer(qDetails.getCorrectAnswer());
            q.setQuizId(qDetails.getQuizId());
            Question updated = questionRepository.save(q);
            return ResponseEntity.ok(updated);
        }).orElse(ResponseEntity.notFound().build());
    }


    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteQuestion(@PathVariable String id) {
        return questionRepository.findById(id).map(q -> {
            questionRepository.delete(q);
            return ResponseEntity.ok().<Void>build();
        }).orElse(ResponseEntity.notFound().build());
    }
}
