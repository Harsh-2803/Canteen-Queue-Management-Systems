package com.canteen.queue.controller;

import com.canteen.queue.dto.request.PaymentVerificationRequest;
import com.canteen.queue.dto.response.OrderResponse;
import com.canteen.queue.dto.response.PaymentOrderResponse;
import com.canteen.queue.entity.Order;
import com.canteen.queue.repository.OrderRepository;
import com.canteen.queue.service.OrderService;
import com.canteen.queue.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/payment")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class PaymentController {
    
    private final PaymentService paymentService;
    private final OrderService orderService;
    private final OrderRepository orderRepository;
    
    @PostMapping("/create-order")
    public ResponseEntity<PaymentOrderResponse> createPaymentOrder(@RequestBody Map<String, Long> request) {
        try {
            Long orderId = request.get("orderId");
            Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
            
            String razorpayOrderId = paymentService.createRazorpayOrder(
                order.getTotalAmount(),
                "order_" + orderId
            );
            
            // Update order with razorpay order id
            order.setRazorpayOrderId(razorpayOrderId);
            orderRepository.save(order);
            
            PaymentOrderResponse response = PaymentOrderResponse.builder()
                .razorpayOrderId(razorpayOrderId)
                .amount(order.getTotalAmount())
                .currency("INR")
                .orderId(orderId)
                .build();
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            throw new RuntimeException("Failed to create payment order: " + e.getMessage());
        }
    }
    
    @PostMapping("/verify")
    public ResponseEntity<Map<String, Object>> verifyPayment(@RequestBody PaymentVerificationRequest request) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            boolean isValid = paymentService.verifyPaymentSignature(
                request.getRazorpayOrderId(),
                request.getRazorpayPaymentId(),
                request.getRazorpaySignature()
            );
            
            if (isValid) {
                // Update order payment status
                OrderResponse orderResponse = orderService.updatePaymentStatus(
                    request.getOrderId(),
                    request.getRazorpayPaymentId(),
                    request.getRazorpayOrderId()
                );
                
                response.put("success", true);
                response.put("message", "Payment verified successfully");
                response.put("order", orderResponse);
                return ResponseEntity.ok(response);
            } else {
                response.put("success", false);
                response.put("message", "Payment verification failed");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Payment verification error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
}
