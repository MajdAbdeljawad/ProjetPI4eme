package tn.esprit.ressources.Repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.ressources.Entites.Product;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
}
