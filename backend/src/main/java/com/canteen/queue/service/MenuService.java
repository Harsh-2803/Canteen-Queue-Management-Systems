package com.canteen.queue.service;

import com.canteen.queue.dto.response.MenuItemResponse;
import com.canteen.queue.entity.MenuItem;
import com.canteen.queue.repository.MenuItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MenuService {
    
    private final MenuItemRepository menuItemRepository;
    
    public List<MenuItemResponse> getMenuItemsByStall(Long stallId) {
        return menuItemRepository.findByStallId(stallId).stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    public List<MenuItemResponse> getAvailableMenuItemsByStall(Long stallId) {
        return menuItemRepository.findByStallIdAndIsAvailable(stallId, true).stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    public MenuItemResponse getMenuItemById(Long id) {
        MenuItem menuItem = menuItemRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Menu item not found with id: " + id));
        return convertToResponse(menuItem);
    }
    
    private MenuItemResponse convertToResponse(MenuItem menuItem) {
        return MenuItemResponse.builder()
            .id(menuItem.getId())
            .name(menuItem.getName())
            .price(menuItem.getPrice())
            .prepTime(menuItem.getPrepTime())
            .isAvailable(menuItem.getIsAvailable())
            .imageUrl(menuItem.getImageUrl())
            .category(menuItem.getCategory())
            .build();
    }
}
