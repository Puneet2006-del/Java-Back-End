package com.Employment_Hub.Job_Listing.repository;

import com.Employment_Hub.Job_Listing.model.Post;

import java.util.List;

public interface SearchRepository {

    List<Post> findByText(String text);
}
