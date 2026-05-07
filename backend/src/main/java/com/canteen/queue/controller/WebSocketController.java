package com.canteen.queue.controller;

import com.canteen.queue.dto.request.OrderStatusUpdateRequest;
import com.canteen.queue.dto.response.OrderResponse;
import com.canteen.queue.service.NotificationService;
import com.canteen.queue.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.stereotype.Controller;

@Controller
@RequiredArgsConstructor
public class WebSocketController {
    
    private final OrderService orderService;
    private final NotificationService notificationService;
    
    @MessageMapping("/order/update/{orderId}")
    public void updateOrderStatus(
            @DestinationVariable Long orderId,
            @Payload OrderStatusUpdateRequest request) {
        
        OrderResponse updatedOrder = orderService.updateOrderStatus(orderId, request.getStatus());
        notificationService.notifyOrderStatusUpdate(updatedOrder);
    }
}
