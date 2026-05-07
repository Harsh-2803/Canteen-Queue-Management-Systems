package com.canteen.queue.controller;

import com.canteen.queue.dto.response.StallResponse;
import com.canteen.queue.service.StallService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/menu")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class StallController {
    
    private final StallService stallService;
    
    @GetMapping("/stalls")
    public ResponseEntity<List<StallResponse>> getAllStalls() {
        return ResponseEntity.ok(stallService.getOnlineEnabledStalls());
    }
    
    @GetMapping("/stalls/{id}")
    public ResponseEntity<StallResponse> getStallById(@PathVariable Long id) {
        return ResponseEntity.ok(stallService.getStallById(id));
    }
}
