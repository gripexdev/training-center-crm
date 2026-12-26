# Stage 1: Build the React app
FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci

# Copy source code and build
COPY frontend/src ./src
COPY frontend/vite.config.ts ./
COPY frontend/tailwind.config.mjs ./
COPY frontend/tsconfig*.json ./
COPY frontend/public ./public

# Build the production React app
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine AS runtime
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx config if needed (default serves dist correctly)
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]