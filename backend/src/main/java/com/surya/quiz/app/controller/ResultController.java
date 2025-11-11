package com.surya.quiz.app.controller;

import com.surya.quiz.app.model.Result;
import com.surya.quiz.app.repositories.ResultRepository;
import com.surya.quiz.app.repositories.ResultRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/results")
public class ResultController {

    @Autowired
    private ResultRepository resultRepository;

    // Create a new result
    @PostMapping
    public Result createResult(@RequestBody Result result) {
        return resultRepository.save(result);
    }

    // Get all results
    @GetMapping
    public List<Result> getAllResults() {
        return resultRepository.findAll();
    }

    // Get result by ID
    @GetMapping("/{id}")
    public Optional<Result> getResultById(@PathVariable String id) {
        return resultRepository.findById(id);
    }

    // Get results by User ID
    @GetMapping("/user/{userId}")
    public List<Result> getResultsByUserId(@PathVariable String userId) {
        return resultRepository.findByUserId(userId);
    }

    // Get results by Quiz ID
    @GetMapping("/quiz/{quizId}")
    public List<Result> getResultsByQuizId(@PathVariable String quizId) {
        return resultRepository.findByQuizId(quizId);
    }

    // Update result
    @PutMapping("/{id}")
    public Result updateResult(@PathVariable String id, @RequestBody Result updatedResult) {
        return resultRepository.findById(id).map(result -> {
            result.setScore(updatedResult.getScore());
            return resultRepository.save(result);
        }).orElseGet(() -> {
            updatedResult.setId(id);
            return resultRepository.save(updatedResult);
        });
    }

    // Delete result
    @DeleteMapping("/{id}")
    public void deleteResult(@PathVariable String id) {
        resultRepository.deleteById(id);
    }
}
