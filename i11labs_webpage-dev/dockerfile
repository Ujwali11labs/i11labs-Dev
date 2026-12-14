# -------------------------------
# Stage 1: Build Next.js static files
# -------------------------------
FROM node:18-alpine AS builder

# Set working directory inside container
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy all source files into container
COPY . .

# Build static export (Next.js generates /out directory)
RUN npm run build

# -------------------------------
# Stage 2: Run the site using Nginx
# -------------------------------
FROM nginx:stable-alpine

# Set working directory for Nginx
WORKDIR /usr/share/nginx/html

# Copy built static files from builder stage
COPY --from=builder /app/out .

# Optional: custom Nginx config (uncomment if needed)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose  Nginx port
EXPOSE 80

# Healthcheck ensures the container is serving traffic
HEALTHCHECK CMD wget -qO- http://localhost:80 || exit 1

# Run Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]

