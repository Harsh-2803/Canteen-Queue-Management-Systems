package com.canteen.queue.controller;

import com.canteen.queue.dto.request.OrderRequest;
import com.canteen.queue.dto.request.OrderStatusUpdateRequest;
import com.canteen.queue.dto.request.WalkinOrderRequest;
import com.canteen.queue.dto.response.OrderResponse;
import com.canteen.queue.entity.enums.OrderStatus;
import com.canteen.queue.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class OrderController {
    
    private final OrderService orderService;
    
    @PostMapping("/create")
    public ResponseEntity<OrderResponse> createOrder(@RequestBody OrderRequest request) {
        OrderResponse response = orderService.createOnlineOrder(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    
    @PostMapping("/walkin")
    public ResponseEntity<OrderResponse> createWalkinOrder(@RequestBody WalkinOrderRequest request) {
        OrderResponse response = orderService.createWalkinOrder(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    
    @GetMapping("/{orderId}")
    public ResponseEntity<OrderResponse> getOrder(@PathVariable Long orderId) {
        return ResponseEntity.ok(orderService.getOrderById(orderId));
    }
    
    @GetMapping("/stall/{stallId}/active")
    public ResponseEntity<List<OrderResponse>> getActiveOrders(
            @PathVariable Long stallId,
            @RequestParam(required = false, defaultValue = "PENDING,PREPARING,READY") String statuses) {
        
        List<OrderStatus> statusList = List.of(
            OrderStatus.PENDING,
            OrderStatus.PREPARING,
            OrderStatus.READY
        );
        
        return ResponseEntity.ok(orderService.getActiveOrdersByStall(stallId, statusList));
    }
    
    @PutMapping("/{orderId}/status")
    public ResponseEntity<OrderResponse> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestBody OrderStatusUpdateRequest request) {
        OrderResponse response = orderService.updateOrderStatus(orderId, request.getStatus());
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/track/{tokenNumber}/stall/{stallId}")
    public ResponseEntity<OrderResponse> trackOrder(
            @PathVariable Integer tokenNumber,
            @PathVariable Long stallId) {
        return ResponseEntity.ok(orderService.trackOrder(tokenNumber, stallId));
    }
}
