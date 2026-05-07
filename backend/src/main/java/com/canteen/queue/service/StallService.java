package com.canteen.queue.service;

import com.canteen.queue.dto.response.StallResponse;
import com.canteen.queue.entity.Stall;
import com.canteen.queue.repository.StallRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StallService {
    
    private final StallRepository stallRepository;
    
    public List<StallResponse> getAllStalls() {
        return stallRepository.findAll().stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    public List<StallResponse> getOnlineEnabledStalls() {
        return stallRepository.findByIsOnlineEnabled(true).stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    public StallResponse getStallById(Long id) {
        Stall stall = stallRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Stall not found with id: " + id));
        return convertToResponse(stall);
    }
    
    private StallResponse convertToResponse(Stall stall) {
        return StallResponse.builder()
            .id(stall.getId())
            .name(stall.getName())
            .capacity(stall.getCapacity())
            .avgPrepTime(stall.getAvgPrepTime())
            .isOnlineEnabled(stall.getIsOnlineEnabled())
            .build();
    }
}
