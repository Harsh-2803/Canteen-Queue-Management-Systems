package com.canteen.queue.dto.request;

import com.canteen.queue.entity.enums.OrderStatus;
import lombok.Data;

@Data
public class OrderStatusUpdateRequest {
    private OrderStatus status;
}
