package com.surya.quiz.app.repositories;

import com.surya.quiz.app.model.Quiz;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface QuizRepository extends MongoRepository<Quiz,String> {
}
