# ---- Build stage: compiles, tests and packages the Spring Boot app ----
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /workspace

# Cache Maven dependencies separately from source changes
COPY pom.xml .
RUN mvn -B -q dependency:go-offline

COPY src ./src
RUN mvn -B -q package

# ---- Runtime stage ----
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

RUN addgroup -S spring && adduser -S spring -G spring
COPY --from=build /workspace/target/backend-0.0.1-SNAPSHOT.jar app.jar
USER spring

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
