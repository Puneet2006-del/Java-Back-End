package com.SpringCart.ecom_proj.service;

import com.SpringCart.ecom_proj.model.Product;
import com.SpringCart.ecom_proj.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    @Autowired
    ProductRepository repo;

    public List<Product> getAllProducts(){
       return repo.findAll();
    }

    public Product getProductByID(int prodId) {
        return repo.findById(prodId).get();
    }
}
