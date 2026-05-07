package com.canteen.queue.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "stalls")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Stall {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, unique = true, length = 100)
    private String name;
    
    @Column(nullable = false)
    private Integer capacity; // Max orders in 15 mins
    
    @Column(name = "avg_prep_time", nullable = false)
    private Integer avgPrepTime; // Average prep time in minutes
    
    @Column(name = "is_online_enabled", nullable = false)
    private Boolean isOnlineEnabled;
    
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @OneToMany(mappedBy = "stall", cascade = CascadeType.ALL)
    private List<MenuItem> menuItems;
    
    @OneToMany(mappedBy = "stall", cascade = CascadeType.ALL)
    private List<Order> orders;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (isOnlineEnabled == null) {
            isOnlineEnabled = true;
        }
        if (capacity == null) {
            capacity = 12;
        }
        if (avgPrepTime == null) {
            avgPrepTime = 8;
        }
    }
}
