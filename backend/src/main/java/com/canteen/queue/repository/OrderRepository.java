package com.canteen.queue.repository;

import com.canteen.queue.entity.Order;
import com.canteen.queue.entity.enums.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    
    // Find last token number for a stall on current day
    @Query("SELECT MAX(o.tokenNumber) FROM Order o WHERE o.stall.id = :stallId AND DATE(o.createdAt) = DATE(:date)")
    Optional<Integer> findLastTokenByStallAndDate(@Param("stallId") Long stallId, @Param("date") LocalDateTime date);
    
    // Count pending and preparing orders for a stall
    Long countByStallIdAndOrderStatus(Long stallId, OrderStatus orderStatus);
    
    // Find active orders for stall dashboard
    List<Order> findByStallIdAndOrderStatusInOrderByCreatedAtAsc(Long stallId, List<OrderStatus> statuses);
    
    // Find order by token and stall for student tracking
    Optional<Order> findByTokenNumberAndStallId(Integer tokenNumber, Long stallId);
    
    // Find all orders for a stall on specific date
    @Query("SELECT o FROM Order o WHERE o.stall.id = :stallId AND DATE(o.createdAt) = DATE(:date) ORDER BY o.createdAt DESC")
    List<Order> findByStallAndDate(@Param("stallId") Long stallId, @Param("date") LocalDateTime date);
}
