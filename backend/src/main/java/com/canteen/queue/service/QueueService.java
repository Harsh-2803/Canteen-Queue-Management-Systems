package com.canteen.queue.service;

import com.canteen.queue.entity.*;
import com.canteen.queue.entity.enums.OrderStatus;
import com.canteen.queue.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class QueueService {
    
    private final OrderRepository orderRepository;
    private final StallRepository stallRepository;
    
    /**
     * Generate next token number for a stall (resets daily)
     * Logic: Find max token for today + 1
     */
    public Integer generateTokenNumber(Long stallId) {
        LocalDateTime today = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);
        Integer lastToken = orderRepository
            .findLastTokenByStallAndDate(stallId, today)
            .orElse(0);
        return lastToken + 1;
    }
    
    /**
     * Calculate estimated preparation time
     * Formula: (pending_count * avg_prep_time) + current_order_time + buffer
     */
    public LocalDateTime calculateEstimatedTime(Long stallId, List<OrderItem> items) {
        // Count pending and preparing orders
        Long pendingCount = orderRepository.countByStallIdAndOrderStatus(stallId, OrderStatus.PENDING);
        Long preparingCount = orderRepository.countByStallIdAndOrderStatus(stallId, OrderStatus.PREPARING);
        Long totalInQueue = pendingCount + preparingCount;
        
        // Get stall config
        Stall stall = stallRepository.findById(stallId)
            .orElseThrow(() -> new RuntimeException("Stall not found"));
        
        // Calculate current order prep time (max of all items)
        int currentOrderTime = items.stream()
            .mapToInt(item -> item.getMenuItem().getPrepTime() * item.getQuantity())
            .max()
            .orElse(5);
        
        // Calculate queue wait time
        int queueTime = totalInQueue.intValue() * stall.getAvgPrepTime();
        
        // Add buffer (3 minutes for walk-in uncertainty)
        int totalMinutes = queueTime + currentOrderTime + 3;
        
        return LocalDateTime.now().plusMinutes(totalMinutes);
    }
    
    /**
     * Get current queue position for an order
     */
    public Integer getQueuePosition(Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        
        List<Order> activeOrders = orderRepository.findByStallIdAndOrderStatusInOrderByCreatedAtAsc(
            order.getStall().getId(),
            List.of(OrderStatus.PENDING, OrderStatus.PREPARING)
        );
        
        for (int i = 0; i < activeOrders.size(); i++) {
            if (activeOrders.get(i).getId().equals(orderId)) {
                return i + 1;
            }
        }
        return 0;
    }
}
