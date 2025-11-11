package com.surya.quiz.app.repositories;

import com.surya.quiz.app.model.Question;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface QuestionRepository extends MongoRepository<Question, String> {
    List<Question> findByQuizId(String quizId); // field name must match exactly
}
