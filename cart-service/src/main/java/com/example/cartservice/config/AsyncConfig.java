package com.example.cartservice.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;

import java.util.concurrent.Executor;

@Configuration
@EnableAsync

public class AsyncConfig {

    @Bean(name = "taskExecutor")
    public Executor taskExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(4);       // always-on threads
        executor.setMaxPoolSize(10);       // max under heavy load
        executor.setQueueCapacity(100);    // queued tasks before rejection
        executor.setThreadNamePrefix("async-cart-");
        executor.initialize();
        return executor;
    }

}
