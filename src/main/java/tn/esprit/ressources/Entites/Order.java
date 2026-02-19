package tn.esprit.ressources.Entites;


import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.ManyToOne;

import java.time.LocalDateTime;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idOrder;

    private Double totalAmount;

    private String status;

    private LocalDateTime orderDate;

    private String paymentMethod;
@JsonIgnore
    @ManyToOne
    private Product product;
}
