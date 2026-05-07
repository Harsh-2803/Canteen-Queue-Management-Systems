package com.canteen.queue.service;

import com.canteen.queue.dto.request.OrderItemRequest;
import com.canteen.queue.dto.request.OrderRequest;
import com.canteen.queue.dto.request.WalkinOrderRequest;
import com.canteen.queue.dto.response.OrderItemResponse;
import com.canteen.queue.dto.response.OrderResponse;
import com.canteen.queue.entity.*;
import com.canteen.queue.entity.enums.OrderStatus;
import com.canteen.queue.entity.enums.OrderType;
import com.canteen.queue.entity.enums.PaymentStatus;
import com.canteen.queue.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final MenuItemRepository menuItemRepository;
    private final StallRepository stallRepository;
    private final QueueService queueService;
    private final NotificationService notificationService;
    
    @Transactional
    public OrderResponse createOnlineOrder(OrderRequest request) {
        // Validate stall
        Stall stall = stallRepository.findById(request.getStallId())
            .orElseThrow(() -> new RuntimeException("Stall not found"));
        
        // Create order
        Order order = Order.builder()
            .stall(stall)
            .tokenNumber(queueService.generateTokenNumber(request.getStallId()))
            .orderType(OrderType.ONLINE)
            .studentPhone(request.getStudentPhone())
            .studentName(request.getStudentName())
            .paymentStatus(PaymentStatus.PENDING)
            .orderStatus(OrderStatus.PENDING)
            .items(new ArrayList<>())
            .build();
        
        // Add order items
        BigDecimal totalAmount = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();
        
        for (OrderItemRequest itemRequest : request.getItems()) {
            MenuItem menuItem = menuItemRepository.findById(itemRequest.getMenuItemId())
                .orElseThrow(() -> new RuntimeException("Menu item not found"));
            
            OrderItem orderItem = OrderItem.builder()
                .order(order)
                .menuItem(menuItem)
                .quantity(itemRequest.getQuantity())
                .itemPrice(menuItem.getPrice())
                .build();
            
            order.addItem(orderItem);
            orderItems.add(orderItem);
            
            totalAmount = totalAmount.add(
                menuItem.getPrice().multiply(new BigDecimal(itemRequest.getQuantity()))
            );
        }
        
        order.setTotalAmount(totalAmount);
        
        // Calculate estimated time
        LocalDateTime estimatedTime = queueService.calculateEstimatedTime(request.getStallId(), orderItems);
        order.setEstimatedTime(estimatedTime);
        
        // Save order
        Order savedOrder = orderRepository.save(order);
        
        return convertToResponse(savedOrder);
    }
    
    @Transactional
    public OrderResponse createWalkinOrder(WalkinOrderRequest request) {
        // Validate stall
        Stall stall = stallRepository.findById(request.getStallId())
            .orElseThrow(() -> new RuntimeException("Stall not found"));
        
        // Create order
        Order order = Order.builder()
            .stall(stall)
            .tokenNumber(queueService.generateTokenNumber(request.getStallId()))
            .orderType(OrderType.WALKIN)
            .paymentStatus(PaymentStatus.COMPLETED) // Walk-in is cash payment
            .orderStatus(OrderStatus.PREPARING)
            .items(new ArrayList<>())
            .build();
        
        // Add order items
        BigDecimal totalAmount = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();
        
        for (OrderItemRequest itemRequest : request.getItems()) {
            MenuItem menuItem = menuItemRepository.findById(itemRequest.getMenuItemId())
                .orElseThrow(() -> new RuntimeException("Menu item not found"));
            
            OrderItem orderItem = OrderItem.builder()
                .order(order)
                .menuItem(menuItem)
                .quantity(itemRequest.getQuantity())
                .itemPrice(menuItem.getPrice())
                .build();
            
            order.addItem(orderItem);
            orderItems.add(orderItem);
            
            totalAmount = totalAmount.add(
                menuItem.getPrice().multiply(new BigDecimal(itemRequest.getQuantity()))
            );
        }
        
        order.setTotalAmount(totalAmount);
        
        // Calculate estimated time
        LocalDateTime estimatedTime = queueService.calculateEstimatedTime(request.getStallId(), orderItems);
        order.setEstimatedTime(estimatedTime);
        
        // Save order
        Order savedOrder = orderRepository.save(order);
        
        // Notify stall dashboard
        OrderResponse response = convertToResponse(savedOrder);
        notificationService.notifyStallNewOrder(response, request.getStallId());
        
        return response;
    }
    
    public OrderResponse getOrderById(Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        return convertToResponse(order);
    }
    
    public List<OrderResponse> getActiveOrdersByStall(Long stallId, List<OrderStatus> statuses) {
        List<Order> orders = orderRepository.findByStallIdAndOrderStatusInOrderByCreatedAtAsc(stallId, statuses);
        return orders.stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    public OrderResponse trackOrder(Integer tokenNumber, Long stallId) {
        Order order = orderRepository.findByTokenNumberAndStallId(tokenNumber, stallId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        return convertToResponse(order);
    }
    
    @Transactional
    public OrderResponse updateOrderStatus(Long orderId, OrderStatus newStatus) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        
        order.setOrderStatus(newStatus);
        Order updatedOrder = orderRepository.save(order);
        
        // Send notification
        OrderResponse response = convertToResponse(updatedOrder);
        notificationService.notifyOrderStatusUpdate(response);
        
        // If order is ready, send special notification
        if (newStatus == OrderStatus.READY) {
            notificationService.notifyOrderReady(response);
        }
        
        return response;
    }
    
    @Transactional
    public OrderResponse updatePaymentStatus(Long orderId, String paymentId, String razorpayOrderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        
        order.setPaymentId(paymentId);
        order.setRazorpayOrderId(razorpayOrderId);
        order.setPaymentStatus(PaymentStatus.COMPLETED);
        order.setOrderStatus(OrderStatus.PREPARING);
        
        Order updatedOrder = orderRepository.save(order);
        
        // Notify stall dashboard
        OrderResponse response = convertToResponse(updatedOrder);
        notificationService.notifyStallNewOrder(response, order.getStall().getId());
        
        return response;
    }
    
    private OrderResponse convertToResponse(Order order) {
        List<OrderItemResponse> itemResponses = order.getItems().stream()
            .map(item -> OrderItemResponse.builder()
                .itemName(item.getMenuItem().getName())
                .quantity(item.getQuantity())
                .price(item.getItemPrice())
                .build())
            .collect(Collectors.toList());
        
        return OrderResponse.builder()
            .id(order.getId())
            .tokenNumber(order.getTokenNumber())
            .stallName(order.getStall().getName())
            .orderType(order.getOrderType())
            .totalAmount(order.getTotalAmount())
            .orderStatus(order.getOrderStatus())
            .paymentStatus(order.getPaymentStatus())
            .estimatedTime(order.getEstimatedTime())
            .items(itemResponses)
            .createdAt(order.getCreatedAt())
            .studentName(order.getStudentName())
            .studentPhone(order.getStudentPhone())
            .build();
    }
}
