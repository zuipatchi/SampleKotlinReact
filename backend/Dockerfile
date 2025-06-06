FROM gradle:8-jdk17 AS build
WORKDIR /app

COPY build.gradle.kts settings.gradle.kts gradle /app/

RUN gradle dependencies --no-daemon || return 0

COPY src /app/src

RUN gradle clean build --no-daemon -x test
RUN ls -l /app/build/libs

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/build/libs/backend-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
