package com.Employment_Hub.Job_Listing.repository;

import com.Employment_Hub.Job_Listing.model.Post;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface PostRepository extends MongoRepository<Post, String> {
}
