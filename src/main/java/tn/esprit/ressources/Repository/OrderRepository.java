package tn.esprit.ressources.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.esprit.ressources.Entites.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {

}
