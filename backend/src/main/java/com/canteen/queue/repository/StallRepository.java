package com.canteen.queue.repository;

import com.canteen.queue.entity.Stall;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface StallRepository extends JpaRepository<Stall, Long> {
    
    List<Stall> findByIsOnlineEnabled(Boolean isOnlineEnabled);
    
    Optional<Stall> findByName(String name);
}
