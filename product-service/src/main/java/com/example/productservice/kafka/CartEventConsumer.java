package com.example.productservice.kafka;

import com.example.productservice.dto.CartEventDto;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.support.KafkaHeaders;
import org.springframework.messaging.handler.annotation.Header;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.stereotype.Component;

@Component
@Slf4j
public class CartEventConsumer {

    @KafkaListener(
            topics = "cart-events",
            groupId = "product-service-group"
    )
    public void consumeCartEvent(
            @Payload CartEventDto event,
            @Header(KafkaHeaders.RECEIVED_TOPIC) String topic,
            @Header(KafkaHeaders.OFFSET) Long offset) {

        log.info("─────────────────────────────────────────");
        log.info("Kafka Event Received");
        log.info("Topic   : {}", topic);
        log.info("Offset  : {}", offset);
        log.info("Event   : {}", event.getEventType());
        log.info("Cart ID : {}", event.getCartId());
        log.info("Product : {}", event.getProductId());
        log.info("Quantity: {}", event.getQuantity());
        log.info("─────────────────────────────────────────");

        // Route to handler based on event type
        switch (event.getEventType()) {
            case "ITEM_ADDED" -> handleItemAdded(event);
            default -> log.warn("Unknown event type: {}", event.getEventType());
        }
    }

    private void handleItemAdded(CartEventDto event) {
        log.info("Processing ITEM_ADDED — productId: {}, quantity: {}",
                event.getProductId(), event.getQuantity());
        // Future: deduct stock, send notification, write audit log, etc.
    }
}