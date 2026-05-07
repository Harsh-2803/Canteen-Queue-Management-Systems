package com.canteen.queue.dto.response;

import com.canteen.queue.entity.enums.*;
import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class OrderResponse {
    private Long id;
    private Integer tokenNumber;
    private String stallName;
    private OrderType orderType;
    private BigDecimal totalAmount;
    private OrderStatus orderStatus;
    private PaymentStatus paymentStatus;
    private LocalDateTime estimatedTime;
    private List<OrderItemResponse> items;
    private LocalDateTime createdAt;
    private String studentName;
    private String studentPhone;
}
