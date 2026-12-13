package com.Unison.simpleWebApp.Service;

import com.Unison.simpleWebApp.Model.Product;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class ProductService {

    List<Product> products = new ArrayList<>(Arrays.asList(
            new Product(101,"Samsung",50000),
            new Product(102,"IPhone", 75000),
            new Product(103,"Nokia",10000)));

    public List<Product> getProducts(){
        return products;
    }

   public Product getProductById(int prodId){
        return products.stream()
                .filter(p -> p.getProdID() == prodId)
                .findFirst().get();
   }

   public void addProducts(Product prod){
        products.add(prod);
   }

    public void updateProducts(Product prod) {
        int index = 0;
        for (int i = 0; i < products.size(); i++) {
            if (products.get(i).getProdID() == prod.getProdID())
                index = i;
        }
        products.set(index,prod);
    }

    public void deleteProduct(int prodId) {
        int index = 0;
        for (int i = 0; i < products.size(); i++) {
            if (products.get(i).getProdID() == prodId)
                index = i;
        }
        products.remove(index);
    }
}
