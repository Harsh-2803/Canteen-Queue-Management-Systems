package com.canteen.queue.dto.request;

import lombok.Data;
import java.util.List;

@Data
public class OrderRequest {
    private Long stallId;
    private String studentPhone;
    private String studentName;
    private List<OrderItemRequest> items;
}
