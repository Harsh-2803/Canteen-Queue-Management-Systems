package com.canteen.queue.controller;

import com.canteen.queue.dto.response.MenuItemResponse;
import com.canteen.queue.service.MenuService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/menu")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class MenuController {
    
    private final MenuService menuService;
    
    @GetMapping("/stall/{stallId}/items")
    public ResponseEntity<List<MenuItemResponse>> getMenuItems(@PathVariable Long stallId) {
        return ResponseEntity.ok(menuService.getAvailableMenuItemsByStall(stallId));
    }
    
    @GetMapping("/items/{id}")
    public ResponseEntity<MenuItemResponse> getMenuItemById(@PathVariable Long id) {
        return ResponseEntity.ok(menuService.getMenuItemById(id));
    }
}
