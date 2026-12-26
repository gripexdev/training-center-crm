# Build stage
FROM maven:3.9.8-eclipse-temurin-21 AS build
WORKDIR /app
COPY backend/pom.xml .
RUN mvn dependency:go-offline -q

COPY backend/src ./src

# Build the application
RUN mvn package -DskipTests -q

# Package stage
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Copy the jar from build stage
COPY --from=build /app/target/*.jar app.jar

# Expose Spring Boot port
EXPOSE 8080

# Environment variables (set at runtime via docker-compose)
ENV SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/training_center_db
ENV SPRING_DATASOURCE_USERNAME=admin
ENV SPRING_DATASOURCE_PASSWORD=admin_password
ENV SPRING_FLYWAY_ENABLED=true

# Run the application
ENTRYPOINT ["java","-jar","/app/app.jar"]