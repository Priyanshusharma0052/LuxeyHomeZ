FROM node:22-alpine AS build
WORKDIR /app/web
COPY web/package*.json ./
RUN npm ci
COPY web/ ./
COPY php/ /app/php/
RUN npm run build

FROM php:8.3-cli-alpine
WORKDIR /app
COPY --from=build /app/web/out ./out
ENV PORT=10000
EXPOSE 10000
CMD ["sh", "-c", "php -S 0.0.0.0:${PORT} -t /app/out"]
