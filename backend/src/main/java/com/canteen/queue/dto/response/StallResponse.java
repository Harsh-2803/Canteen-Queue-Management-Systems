package com.canteen.queue.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class StallResponse {
    private Long id;
    private String name;
    private Integer capacity;
    private Integer avgPrepTime;
    private Boolean isOnlineEnabled;
}
