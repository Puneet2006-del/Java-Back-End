package com.Unison.simpleWebApp.Service;

import com.Unison.simpleWebApp.Model.Product;
import com.Unison.simpleWebApp.Repository.ProductRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class ProductService {

    @Autowired
    ProductRepo repo;

//    List<Product> products = new ArrayList<>(Arrays.asList(
//            new Product(101,"Samsung",50000),
//            new Product(102,"IPhone", 75000),
//            new Product(103,"Nokia",10000)));

    public List<Product> getProducts(){
        return repo.findAll();
    }

   public Product getProductById(int prodId){
        return repo.findById(prodId).orElse(new Product());
   }

   public void addProducts(Product prod){
        repo.save(prod);
   }

    public void updateProducts(Product prod) {
        repo.save(prod);
    }

    public void deleteProduct(int prodId) {
        repo.deleteById(prodId);
    }
}
