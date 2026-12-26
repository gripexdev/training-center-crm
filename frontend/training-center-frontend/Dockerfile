# Build stage
FROM node:20-alpine AS build
WORKDIR /app

# Copy package files and install dependencies
COPY frontend/training-center-frontend/package.json frontend/training-center-frontend/package-lock.json ./
COPY frontend/training-center-frontend/tailwind.config.mjs ./
COPY frontend/training-center-frontend/postcss.config.cjs ./
RUN npm ci

# Copy source files
COPY frontend/training-center-frontend/vite.config.ts ./
COPY frontend/training-center-frontend/tsconfig*.json ./
COPY frontend/training-center-frontend/index.html ./
COPY frontend/training-center-frontend/public ./public
COPY frontend/training-center-frontend/src ./src

# Build the application
RUN npm run build

# Production stage - serve with Nginx
FROM nginx:alpine

# Remove default nginx website
RUN rm -rf /usr/share/nginx/html/*

# Copy built files from build stage
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port
EXPOSE 80

# Start Nginx
ENTRYPOINT ["nginx", "-g", "daemon off;"]