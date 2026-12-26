package com.trainingcenter;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.core.session.SessionInformation;
import org.springframework.security.core.session.SessionRegistry;
import org.springframework.security.core.session.SessionRegistryImpl;

@SpringBootApplication
public class TrainingCenterApplication {

    public static void main(String[] args) {
        SpringApplication.run(TrainingCenterApplication.class, args);
    }
}