# Шаг 1 — сборка фронта
FROM node:20-alpine AS frontend
WORKDIR /frontend
COPY srs-web/package*.json ./
RUN npm ci
COPY srs-web ./
RUN npm run build

# Шаг 2 — сборка бэка
FROM maven:3.9.6-eclipse-temurin-21 AS backend
WORKDIR /app
COPY src-backend/pom.xml .
COPY src-backend/src ./src
COPY --from=frontend /frontend/dist ./src/main/resources/static
RUN mvn clean package -DskipTests

# Шаг 3 — финальный образ
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=backend /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]