package tn.esprit.ressources.Entites;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idProduct;

    private String name;

    private String description;

    private int stock;

    private String category;

    private String image;
    private Double price;
    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL)
    private List<Order> orders;


}
