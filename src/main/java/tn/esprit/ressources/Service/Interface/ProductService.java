package tn.esprit.ressources.Service.Interface;

import tn.esprit.ressources.Entites.Product;

import java.util.List;

public interface ProductService {


    Product addProduct(Product product);

    Product updateProduct(Long id, Product product);

    Product getProductById(Long id);

    List<Product> getAllProducts();

    void deleteProduct(Long id);
}
