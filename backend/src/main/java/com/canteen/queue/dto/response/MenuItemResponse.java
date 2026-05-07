package com.canteen.queue.dto.response;

import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;

@Data
@Builder
public class MenuItemResponse {
    private Long id;
    private String name;
    private BigDecimal price;
    private Integer prepTime;
    private Boolean isAvailable;
    private String imageUrl;
    private String category;
}
