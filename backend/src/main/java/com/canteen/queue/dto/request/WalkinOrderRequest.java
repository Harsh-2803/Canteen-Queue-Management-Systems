package com.canteen.queue.dto.request;

import lombok.Data;
import java.util.List;

@Data
public class WalkinOrderRequest {
    private Long stallId;
    private List<OrderItemRequest> items;
}
