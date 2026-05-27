package com.example.cartservice.kafka;

import com.example.cartservice.dto.CartEvent;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.support.SendResult;
import org.springframework.stereotype.Component;

import java.util.concurrent.CompletableFuture;

@Component
@RequiredArgsConstructor
@Slf4j
public class CartEventProducer {

    private static final String TOPIC = "cart-events";

    private final KafkaTemplate<String, CartEvent> kafkaTemplate;

    public void publishCartEvent(CartEvent event) {
        log.info("Publishing Kafka event to topic '{}': {}", TOPIC, event);

        CompletableFuture<SendResult<String, CartEvent>> future =
                kafkaTemplate.send(TOPIC, event);

        future.whenComplete((result, ex) -> {
            if (ex != null) {
                log.error("Failed to publish event: {}", ex.getMessage());
            } else {
                log.info("Event published successfully — offset: {}",
                        result.getRecordMetadata().offset());
            }
        });
    }
}
