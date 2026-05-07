package com.canteen.queue.repository;

import com.canteen.queue.entity.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    
    List<MenuItem> findByStallIdAndIsAvailable(Long stallId, Boolean isAvailable);
    
    List<MenuItem> findByStallId(Long stallId);
    
    List<MenuItem> findByCategory(String category);
}
