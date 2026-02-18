package tn.esprit.ressources.Entites;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Resource {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long resourceId;

    private String title;

    private String description;

    @Enumerated(EnumType.STRING)
    private ResourceType type;

    private String fileUrl;

    private LocalDateTime uploadDate;

}
