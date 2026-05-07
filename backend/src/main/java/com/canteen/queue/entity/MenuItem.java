package com.canteen.queue.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "menu_items", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"stall_id", "name"})
})
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MenuItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "stall_id", nullable = false)
    private Stall stall;
    
    @Column(nullable = false, length = 100)
    private String name;
    
    @Column(nullable = false, precision = 7, scale = 2)
    private BigDecimal price;
    
    @Column(name = "prep_time", nullable = false)
    private Integer prepTime; // minutes
    
    @Column(name = "is_available", nullable = false)
    private Boolean isAvailable;
    
    @Column(name = "image_url", length = 255)
    private String imageUrl;
    
    @Column(length = 50)
    private String category;
    
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (isAvailable == null) {
            isAvailable = true;
        }
        if (prepTime == null) {
            prepTime = 5;
        }
    }
}
