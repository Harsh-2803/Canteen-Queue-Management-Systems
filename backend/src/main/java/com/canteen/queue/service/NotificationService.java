package com.canteen.queue.service;

import com.canteen.queue.dto.response.OrderResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class NotificationService {
    
    private final SimpMessagingTemplate messagingTemplate;
    
    /**
     * Notify stall dashboard about new order (online or walk-in)
     */
    public void notifyStallNewOrder(OrderResponse orderResponse, Long stallId) {
        String topic = "/topic/stall/" + stallId + "/orders";
        messagingTemplate.convertAndSend(topic, orderResponse);
    }
    
    /**
     * Notify student about order status change
     */
    public void notifyOrderStatusUpdate(OrderResponse orderResponse) {
        String topic = "/topic/order/" + orderResponse.getId() + "/status";
        messagingTemplate.convertAndSend(topic, orderResponse);
    }
    
    /**
     * Notify when order is ready for collection
     */
    public void notifyOrderReady(OrderResponse orderResponse) {
        if (orderResponse.getStudentPhone() != null) {
            // Future: Send SMS notification
            String message = String.format("Order #%d is ready for collection at %s", 
                orderResponse.getTokenNumber(), orderResponse.getStallName());
            // SMS integration here
        }
        notifyOrderStatusUpdate(orderResponse);
    }
}
