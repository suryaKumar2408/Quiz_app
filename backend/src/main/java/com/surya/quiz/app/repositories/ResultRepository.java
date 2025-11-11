package com.surya.quiz.app.repositories;

import com.surya.quiz.app.model.Result;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ResultRepository extends MongoRepository<Result, String> {
    List<Result> findByUserId(String userId);
    List<Result> findByQuizId(String quizId);
}
