# ---- Stage 1: Build the app ----
FROM node:20-alpine AS builder

# Create app directory
WORKDIR /app

# Install dependencies first (better layer caching)
COPY package*.json ./
# If your project uses pnpm/yarn, adjust this line
RUN npm install

# Copy the rest of the source code
COPY . .

# Build the app (assumes `npm run build` creates a production bundle)
RUN npm run build

# ---- Stage 2: Serve the built app ----
FROM nginx:1.27-alpine

# Copy built files.
# If your build output folder is "build" instead of "dist",
# change /app/dist to /app/build
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose HTTP port
EXPOSE 80

# Run nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]

