package com.trainingcenter.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Paths;

@Configuration
public class WebMvcConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Serve uploaded course content files from the "uploads" directory
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations(Paths.get("uploads").toAbsolutePath().toUri().toString());
    }
}
