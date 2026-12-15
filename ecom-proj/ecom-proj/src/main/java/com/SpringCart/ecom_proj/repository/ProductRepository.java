package com.SpringCart.ecom_proj.repository;

import com.SpringCart.ecom_proj.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepository extends JpaRepository<Product, Integer> {
    @Query("Select p from Product p WHERE "+
            "LOWER (p.name) LIKE LOWER(CONCAT('%, :keyword, %')) OR" +
            "LOWER (p.description) LIKE LOWER(CONCAT('%, :keyword, %')) OR" +
            "LOWER (p.brand) LIKE LOWER(CONCAT('%, :keyword, %')) OR" +
            "LOWER (p.category) LIKE LOWER(CONCAT('%, :keyword, %'))")

}
