# Stage 1: Build the React app
FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies
COPY training-center-frontend/package.json training-center-frontend/package-lock.json ./
RUN npm ci

# Copy source code and build
COPY training-center-frontend/src ./src
COPY training-center-frontend/vite.config.ts ./
COPY training-center-frontend/tailwind.config.mjs ./
COPY training-center-frontend/tsconfig*.json ./
COPY training-center-frontend/public ./public

# Build the production React app
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine AS runtime
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx config if needed (default serves dist correctly)
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]